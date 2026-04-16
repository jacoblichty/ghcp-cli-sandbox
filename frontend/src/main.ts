import { GameApp } from './core/game-app.js';

const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
const app = new GameApp(canvas);
app.start();
