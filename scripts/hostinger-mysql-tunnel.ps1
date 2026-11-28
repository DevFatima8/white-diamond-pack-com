# SSH tunnel: local port 3308 -> MySQL on Hostinger (only works if SSH is enabled in hPanel).
# 1. hPanel -> Advanced -> SSH Access -> Enable, note hostname and port (often 65002).
# 2. Run: .\scripts\hostinger-mysql-tunnel.ps1
# 3. In .env.local set:
#    DATABASE_URL="mysql://USER:PASS@127.0.0.1:3308/DATABASE"

param(
  [string]$SshHost = "194.59.164.63",
  [string]$SshUser = "u136488108",
  [int]$SshPort = 65002,
  [int]$LocalPort = 3308
)

Write-Host "Forwarding 127.0.0.1:$LocalPort -> MySQL on $SshHost (SSH $SshPort)..."
Write-Host "Leave this window open. Press Ctrl+C to stop."
ssh -N -p $SshPort -L "${LocalPort}:127.0.0.1:3306" "${SshUser}@${SshHost}"