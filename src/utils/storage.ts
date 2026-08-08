/**
 * @license
 * Apache-2.0
 * LocalStorage Persistence & Default Seed Data for Synapse Hub
 */

import { AppData, MessageItem, ProgressEntry, NoteItem, PomodoroRecord, ThemeMode } from '../types';
import { formatDateOnly, formatCurrentHalfHour } from './timeUtils';

const STORAGE_KEY = 'synapse_hub_data';

export const DEFAULT_SEED_DATA: AppData = {
  theme: 'dark',
  messages: [
    {
      id: 'msg-1',
      category: '重要',
      title: '歡迎使用「智匯中樞」學習與訊息整合平台 v2.0',
      content:
        '本平台專為追求科學理性與文學感性的學習者設計。\n- 系統全域同步即時時間，精確至秒。\n- 獨立三大欄位：數位消息網、計畫進度紀錄表與雙模式筆記專區。\n- 支援半小時為單位的航空日誌進度追蹤與番茄鐘統計。',
      timestamp: '2026-08-08T09:00:00',
      isPinned: true,
    },
    {
      id: 'msg-2',
      category: '講義',
      title: '演算法與資料結構：動態規劃（Dynamic Programming）複習要點',
      content:
        '請全體學員確認今日進度：\n- 1. 釐清重疊子問題（Overlapping Subproblems）與最佳子結構（Optimal Substructure）。\n- 2. 練習狀態轉移方程式推導。\n- 3. 完成 Note 專區中的「程式筆記」程式碼實作練習。',
      timestamp: '2026-08-08T11:30:00',
    },
    {
      id: 'msg-3',
      category: '活動',
      title: '週末讀書會：卡爾·波普爾《科學發現的邏輯》線上研討',
      content:
        '研討會資訊如下：\n- 時間：本週六晚間 20:00 - 21:30\n- 主題：可偽證性（Falsifiability）與知識積累的本質\n- 閱讀頁數：第一章至第四章',
      timestamp: '2026-08-08T14:15:00',
    },
  ],
  progress: [
    {
      id: 'prog-1',
      time: formatCurrentHalfHour(),
      content: '進行 React Context API 與狀態管理模組之架構最佳化重構。',
      category: '程式開發',
      tags: ['#React', '#StateManagement'],
      createdAt: new Date().toISOString(),
    },
    {
      id: 'prog-2',
      time: '2026-08-08 10:00',
      content: '閱讀《量子力學概念發展史》第三章，撰寫隨堂閱讀摘要。',
      category: '物理研習',
      tags: ['#Physics', '#Reading'],
      createdAt: new Date().toISOString(),
    },
    {
      id: 'prog-3',
      time: '2026-08-08 09:00',
      content: '完成第一個 25 分鐘專注番茄鐘，梳理「智匯中樞」規格需求。',
      category: '專注思考',
      tags: ['#Pomodoro', '#Planning'],
      createdAt: new Date().toISOString(),
    },
  ],
  notes: [
    {
      id: 'note-1',
      title: '波赫士與博弈論的交會思考',
      content:
        '<p>在《小徑分叉的花園》中，時間並非單向流動的直線，而是一個無窮無盡的網絡。這與現代決策樹（Decision Tree）及賽局理論（Game Theory）中的可能性分支極其相似。</p><p>當我們在程式碼中寫下條件分歧 <span style="color:#D69E2E;background-color:rgba(255,235,59,0.4);padding:0 2px;border-radius:2px;">if...else</span> 時，實際上正是創造了一個迷宮的分叉點。</p>',
      type: 'normal',
      updatedAt: '2026-08-08 13:45',
      history: [],
    },
    {
      id: 'note-2',
      title: 'Fast Fibonacci via Matrix Exponentiation',
      content:
        '以下為利用矩陣快速冪演算法以 O(log N) 時間複雜度求解費氏數列之 C++ 實作：\n\n```cpp\n#include <iostream>\n#include <vector>\n\ntypedef long long ll;\nconst int MOD = 1e9 + 7;\n\nvoid multiply(ll F[2][2], ll M[2][2]) {\n    ll x = (F[0][0] * M[0][0] + F[0][1] * M[1][0]) % MOD;\n    ll y = (F[0][0] * M[0][1] + F[0][1] * M[1][1]) % MOD;\n    ll z = (F[1][0] * M[0][0] + F[1][1] * M[1][0]) % MOD;\n    ll w = (F[1][0] * M[0][1] + F[1][1] * M[1][1]) % MOD;\n    F[0][0] = x; F[0][1] = y;\n    F[1][0] = z; F[1][1] = w;\n}\n\nvoid power(ll F[2][2], int n) {\n    if (n == 0 || n == 1) return;\n    ll M[2][2] = {{1, 1}, {1, 0}};\n    power(F, n / 2);\n    multiply(F, F);\n    if (n % 2 != 0) multiply(F, M);\n}\n```\n此法能精確處理大規模數據，展現數學構造的極致簡潔。',
      type: 'code',
      updatedAt: '2026-08-08 12:20',
      history: [],
    },
  ],
  pomodoroRecords: [
    {
      id: 'pomo-1',
      date: formatDateOnly(),
      duration: 25,
      timestamp: new Date().toISOString(),
      mode: 'focus',
    },
    {
      id: 'pomo-2',
      date: formatDateOnly(),
      duration: 45,
      timestamp: new Date().toISOString(),
      mode: 'focus',
    },
  ],
};

export function loadAppData(): AppData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      saveAppData(DEFAULT_SEED_DATA);
      return DEFAULT_SEED_DATA;
    }
    const parsed = JSON.parse(raw);
    return {
      theme: parsed.theme || 'dark',
      messages: parsed.messages || DEFAULT_SEED_DATA.messages,
      progress: parsed.progress || DEFAULT_SEED_DATA.progress,
      notes: parsed.notes || DEFAULT_SEED_DATA.notes,
      pomodoroRecords: parsed.pomodoroRecords || DEFAULT_SEED_DATA.pomodoroRecords,
    };
  } catch (err) {
    console.error('Failed to parse localStorage data:', err);
    return DEFAULT_SEED_DATA;
  }
}

export function saveAppData(data: AppData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.error('Failed to save data to localStorage:', err);
  }
}
