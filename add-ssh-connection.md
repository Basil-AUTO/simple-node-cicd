
``` bash
# ssh-keygen -t ed25519 -f "C:\Users\Test Environment\.ssh\swift-invite" -C "Basilswift@gmail.com"

ssh-keygen -t ed25519 -C "Basilswift@gmail.com"

Set-Service -Name ssh-agent -StartupType Automatic

Start-Service ssh-agent


Get-Service ssh-agent

#ssh-add "C:\Users\Administrator\.ssh\id_ed25519"

ssh-add "C:\Users\Test Environment\.ssh\id_ed25519"


ssh-add -l

git remote set-url origin git@github.com:Basil-AUTO/simple-node-cicd.git

PS H:\simple-node-cicd> ssh -T git@github.com

```text
Hi Basil-AUTO! You've successfully authenticated, but GitHub does not provide shell access.
```

notepad "C:\Users\Test Environment\.ssh\config"

Host github.com
  HostName github.com
  User git
  IdentityFile "C:\Users\Test Environment\.ssh\swift-invite"
  IdentitiesOnly yes
```

## remove ssh

ssh-add -D # delete all key