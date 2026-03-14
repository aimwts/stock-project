import { NextResponse } from 'next/server';
import { spawn } from 'child_process';

export async function GET(): Promise<Response> {
  return new Promise((resolve) => {
    const pythonPath = '/home/aim/stock_project/venv/bin/python3';
    const scriptPath = '/home/aim/stock_project/stock_monitor.py';
    const pythonProcess = spawn(pythonPath, [scriptPath]);
    let result = '';
    pythonProcess.stdout.on('data', (data) => { result += data.toString(); });
    pythonProcess.on('close', (code) => {
      if (code !== 0) {
        resolve(NextResponse.json({ error: 'Python script failed' }, { status: 500 }));
      } else {
        try {
          resolve(NextResponse.json(JSON.parse(result)));
        } catch (e) {
          resolve(NextResponse.json({ error: 'Parse Error', raw: result }, { status: 500 }));
        }
      }
    });
  });
}
