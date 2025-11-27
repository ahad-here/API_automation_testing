@echo off
echo 🚀 Starting Performance Tests...

mkdir results 2>nul

echo.
echo 📊 Test 1: Basic Load Test (100 VUs, 2 minutes)
k6 run --out json=results/load-test-1.json k6/scenarios/load-test-1.js

echo.
echo 📊 Test 2: Stress Test (200 VUs, 3 minutes)  
k6 run --out json=results/load-test-2.json k6/scenarios/load-test-2.js

echo.
echo ✅ Performance Tests Completed!
echo 📁 Results saved in: results/
echo 📊 View HTML reports: results/