## Setup

**Install base tools**

```powershell
npm i
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

**Setting up symlinks**
Go to the symlinks file and run it (with admin perms if you can't normally run it).
This will instantly apply changes to your minecraft folder.

**Manual compile**

```powershell
npm run local-deploy
```

**Automatic compile on save**

```powershell
npm run local-deploy -- --watch
```

### Other Commands

**Creates a .mcaddon**

```powershell
   npm run mcaddon
```
