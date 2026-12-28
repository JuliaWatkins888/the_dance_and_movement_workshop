# Core

<a alt="Nx logo" href="https://nx.dev" target="_blank" rel="noreferrer"><img src="https://raw.githubusercontent.com/nrwl/nx/master/images/nx-logo.png" width="45"></a>

✨ Your new, shiny [Nx workspace](https://nx.dev) is ready ✨.

[Learn more about this workspace setup and its capabilities](https://nx.dev/getting-started/intro#learn-nx?utm_source=nx_project&amp;utm_medium=readme&amp;utm_campaign=nx_projects) or run `npx nx graph` to visually explore what was created. Now, let's get you up to speed!

## Environment

All variables are listed in [`.env.example`](.env.example). On the deployed API, set them in the
host's environment settings.

### Email (Resend)

The API sends one kind of email today: password reset links (the "Forgot password?" link on the
site, CMS and Time Clock login screens, and the envelope button in CMS → Users).

| Variable | Value |
| --- | --- |
| `EMAIL_RESEND_API_KEY` | A Resend API key with sending access. |
| `EMAIL_FROM` | `The Dance and Movement Workshop <no-reply@your-domain>`. The domain must be verified in Resend (Domains → Add domain, then add the DNS records it lists at the domain's DNS host). |
| `EMAIL_REPLY_TO` | Optional. Where replies go, such as the studio inbox. |
| `PUBLIC_WEB_URL` | Optional. The site address used in emailed links. Defaults to the first `WEB_ORIGIN`. |

Without a key and sender in production, the "Forgot password?" page tells visitors to contact the
studio, and the Users button is hidden. Outside production, emails are printed to the API log
instead, so local work needs no Resend account. Reset links are single-use, expire after an hour,
and sign the account out everywhere once used.

### Image storage (Cloudflare R2)

Every CMS image upload (gallery, staff, programs, workshops, events, products, logo and home
image) goes to one R2 bucket through R2's S3-compatible API.

| Variable | Value |
| --- | --- |
| `STORAGE_ENDPOINT` | `https://<ACCOUNT_ID>.r2.cloudflarestorage.com`, the account's S3 API host. **Don't** add the bucket name to the path. |
| `STORAGE_BUCKET` | The bucket name. |
| `STORAGE_ACCESS_KEY_ID` / `STORAGE_SECRET_ACCESS_KEY` | From an R2 API token (R2 → Manage API tokens) with **Object Read & Write** permission, scoped to this bucket. |
| `STORAGE_PUBLIC_BASE_URL` | The bucket's **public** address: its `https://pub-….r2.dev` URL (bucket → Settings → Public access) or a custom domain connected to the bucket. This is never the `r2.cloudflarestorage.com` API host, because that host isn't publicly readable and images would fail to load. |
| `STORAGE_REGION` | `auto` (the default). |
| `STORAGE_FORCE_PATH_STYLE` | `false` (the default). |

When the API starts, it logs a line like the one below, or a `⚠️ Storage NOT configured` warning
that lists the missing variables. The log never shows the keys.

```
🪣 Storage: bucket "studio-images" via <account>.r2.cloudflarestorage.com, public URL https://pub-xxxx.r2.dev
```

It also warns about common mistakes, such as a bucket name in the endpoint path or the API host
used as the public URL. When an upload fails, the CMS shows a short message. The API log has the
R2 error code, for example `[storage] Storage upload failed: AccessDenied (HTTP 403) - …`:

- `AccessDenied`: the token doesn't have Object Read & Write on this bucket.
- `NoSuchBucket`: `STORAGE_BUCKET` is wrong, or the endpoint has the bucket in its path.
- `SignatureDoesNotMatch` / `InvalidAccessKeyId`: the keys are wrong or don't belong to this account.
- `InvalidStorageConfig`: a variable is missing or isn't a valid URL.

## Run tasks

To run tasks with Nx use:

```sh
npx nx <target> <project-name>
```

For example:

```sh
npx nx build myproject
```

These targets are either [inferred automatically](https://nx.dev/concepts/inferred-tasks?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) or defined in the `project.json` or `package.json` files.

[More about running tasks in the docs &raquo;](https://nx.dev/features/run-tasks?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

## Add new projects

While you could add new projects to your workspace manually, you might want to leverage [Nx plugins](https://nx.dev/concepts/nx-plugins?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) and their [code generation](https://nx.dev/features/generate-code?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) feature.

To install a new plugin you can use the `nx add` command. Here's an example of adding the React plugin:
```sh
npx nx add @nx/react
```

Use the plugin's generator to create new projects. For example, to create a new React app or library:

```sh
# Generate an app
npx nx g @nx/react:app demo

# Generate a library
npx nx g @nx/react:lib some-lib
```

You can use `npx nx list` to get a list of installed plugins. Then, run `npx nx list <plugin-name>` to learn about more specific capabilities of a particular plugin. Alternatively, [install Nx Console](https://nx.dev/getting-started/editor-setup?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) to browse plugins and generators in your IDE.

[Learn more about Nx plugins &raquo;](https://nx.dev/concepts/nx-plugins?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) | [Browse the plugin registry &raquo;](https://nx.dev/plugin-registry?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

## Set up CI!

### Step 1

To connect to Nx Cloud, run the following command:

```sh
npx nx connect
```

Connecting to Nx Cloud ensures a [fast and scalable CI](https://nx.dev/ci/intro/why-nx-cloud?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) pipeline. It includes features such as:

- [Remote caching](https://nx.dev/ci/features/remote-cache?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Task distribution across multiple machines](https://nx.dev/ci/features/distribute-task-execution?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Automated e2e test splitting](https://nx.dev/ci/features/split-e2e-tasks?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Task flakiness detection and rerunning](https://nx.dev/ci/features/flaky-tasks?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

### Step 2

Use the following command to configure a CI workflow for your workspace:

```sh
npx nx g ci-workflow
```

[Learn more about Nx on CI](https://nx.dev/ci/intro/ci-with-nx#ready-get-started-with-your-provider?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

## Install Nx Console

Nx Console is an editor extension that enriches your developer experience. It lets you run tasks, generate code, and improves code autocompletion in your IDE. It is available for VSCode and IntelliJ.

[Install Nx Console &raquo;](https://nx.dev/getting-started/editor-setup?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

## Useful links

Learn more:

- [Learn more about this workspace setup](https://nx.dev/getting-started/intro#learn-nx?utm_source=nx_project&amp;utm_medium=readme&amp;utm_campaign=nx_projects)
- [Learn about Nx on CI](https://nx.dev/ci/intro/ci-with-nx?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Releasing Packages with Nx release](https://nx.dev/features/manage-releases?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [What are Nx plugins?](https://nx.dev/concepts/nx-plugins?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

And join the Nx community:
- [Discord](https://go.nx.dev/community)
- [Follow us on X](https://twitter.com/nxdevtools) or [LinkedIn](https://www.linkedin.com/company/nrwl)
- [Our Youtube channel](https://www.youtube.com/@nxdevtools)
- [Our blog](https://nx.dev/blog?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
