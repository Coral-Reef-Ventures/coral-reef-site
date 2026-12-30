# The accounts' baseline

Every Coral Reef app runs in an account per environment (Streamlane ADR 0087; the plan, with the account ids, is
`docs/plans/cells-and-accounts.md` in the streamlane repository).

| Profile | Account | OU |
| --- | --- | --- |
| `crv-dev` | 171180525205 | NonProd |
| `crv-staging` | 715844023793 | NonProd |
| `crv-prod` | 027677878969 | Prod |
| `crv-sandbox` | 650836812608 | Sandbox |

The profiles share one Identity Center sign-in: `aws sso login --sso-session crv`.

`baseline.yml` is the one stack every account holds, `account-baseline`:

- GitHub's OIDC provider, and a deploy role per repository (`github-deploy-<repository>`) that only that repository's
  GitHub environment of the same name can assume (`repo:<owner>/<repository>:environment:<dev|staging|prod>`). A
  deploy may start and follow an Amplify Hosting build and deploy CDK stacks through the bootstrap's roles, and nothing
  else. Only the product owner starts a prod deploy (each repository's CLAUDE.md); no agent does. The sandbox account
  has none.
- `github-sandbox-ci-streamlane`, in the sandbox account only, for Streamlane's nightly browser run (Streamlane ADR
  0120, SL-568): it deploys the sandbox slot `crv-ci` and runs the e2e suite there, with administrator access as an
  agent's sign-in has. Only streamlane's GitHub environment `sandbox-ci` may assume it. It names the account's OIDC
  provider by ARN: that provider was made by hand, outside this stack.
- `github-data-streamlane`, for Streamlane's data scripts (the demo seed), which only streamlane's `dev` and `staging`
  GitHub environments may assume: tables, the areas' functions, user lookups and the snapshot bucket, and the family
  organizations writer's name (`/family/organizations/*`), which the backfill and reconciliation after each deploy
  invoke (Streamlane ADR 0167).
- `amplify-backend-deploy`, the service role Amplify Hosting builds with, which a deploy may hand to an app.
- `crv-build-artifacts-<account>`, where a deploy leaves what a build in the same account reads: Streamlane's backend
  outputs (`streamlane/current/amplify_outputs.json`, and a copy under each commit), kept 90 days. Deploys write it;
  `amplify-backend-deploy` reads it. Deploys also read the names Streamlane's areas publish (`/streamlane/*`).

Apply it, and bootstrap CDK in us-east-2, after changing the template or creating an account:

```sh
for env in dev staging prod sandbox; do
  aws cloudformation deploy --profile crv-$env --region us-east-2 --stack-name account-baseline \
    --template-file infra/accounts/baseline.yml --parameter-overrides Environment=$env --capabilities CAPABILITY_NAMED_IAM
  pnpm exec cdk bootstrap aws://$(aws sts get-caller-identity --profile crv-$env --query Account --output text)/us-east-2 \
    --profile crv-$env
done
```

Each account's Lambda concurrency quota was requested at 1000 on 2026-10-12 (new accounts start at 10).

## GitHub's side

Each of the four repositories (coral-reef-site, streamlane, driftline, intentset) has the environments `dev`,
`staging` and `prod`, each deployable from `main` only, each with the variables `AWS_ROLE_ARN` (that environment's
`github-deploy-<repository>` role) and `AWS_REGION`. No `prod` requires a reviewer: starting the run by hand is the
product owner's approval, the same in all four. GitHub's Team plan offers required reviewers on private repositories
only under Enterprise, so streamlane's and driftline's never had one, and on 2026-10-14 the product owner dropped the
one coral-reef-site's and intentset's public repositories had, so a prod deploy no longer waits for a second click.

streamlane also has `site-dev`, `site-staging` and `site-prod` (2026-10-22, Streamlane SL-326), set up the same way
and holding the same `github-deploy-streamlane` role, which trusts both names in each account. Its public site deploys
in them once the repository variable `SITE_ENVIRONMENT_PREFIX` is `site-`, so Streamlane never reads a site deploy as
the product's.

streamlane's `sandbox-ci` (Streamlane SL-568) is deployable from `main` only and holds no variable: the workflow reads
the role from the repository variable `BROWSER_EVIDENCE_AWS_ROLE_ARN`.
