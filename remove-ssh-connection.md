# Remove SSH Connection and Revert to HTTPS

To completely remove the SSH connection and revert your repository back to HTTPS, delete the local key files, clear the key from your SSH agent, and switch your Git remote URL back to `https://`.

## 1. Remove the key from the SSH agent
Unload the key from memory so Windows stops trying to authenticate with it:

```powershell
ssh-add -d "C:\Users\Test Environment\.ssh\swift-invite"
```

*(Or run `ssh-add -D` to clear all loaded SSH keys at once.)*

## 2. Delete the SSH key files from your computer
Remove both the private and public key files you generated:

```powershell
Remove-Item "C:\Users\Test Environment\.ssh\swift-invite*"
```

*(Optional) If you also want to stop and disable the Windows SSH agent service you started earlier:*

```powershell
Stop-Service ssh-agent
Set-Service -Name ssh-agent -StartupType Disabled
```

## 3. Switch your repository remote back to HTTPS
Inside `H:\simple-node-cicd`, reset `origin` to the HTTPS URL:

```powershell
git remote set-url origin https://github.com/Basil-AUTO/simple-node-cicd.git
```

## 4. Remove the public key from GitHub (Optional)
If you already pasted `swift-invite.pub` into your GitHub account, go to **Settings > SSH and GPG keys** on GitHub and click **Delete** next to that key.

## How to push over HTTPS instead
Since GitHub no longer accepts account passwords over HTTPS, authenticate using either:
* **GitHub CLI (Easiest):** Run `gh auth login` in PowerShell and follow the browser prompt.
* **Personal Access Token (PAT):** Generate a classic token under **Settings > Developer settings > Personal access tokens** with the `repo` scope, and paste that token when Git asks for your password.
