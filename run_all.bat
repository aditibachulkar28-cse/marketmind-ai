@echo off
echo Starting MarketMind AI (Integrated Runtime on http://localhost:3000)...
if not exist node_modules (
  echo Installing Node dependencies...
  call npm install
)
call npm run dev
