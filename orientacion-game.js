// Variables globales del juego
let gameState = 'menu'; // 'menu', 'playing', 'feedback', 'gameOver'
let currentLevel = 1;
let score = 0;
let round = 0;
let maxRounds = 10;
let currentCharacter = 'kawaii'; // 'kawaii', 'goku', 'pikachu', 'custom'
let customCharacterImage = null;

// Variables del personaje
let character = {
  x: 0,
  y: 0,
  orientation: 'front', // 'front', 'back', 'leftProfile', 'rightProfile', 'threeFourthLeft', 'threeFourthRight'
  targetHand: 'right', // 'left' o 'right'
  leftHandArea: {},
  rightHandArea: {},
  scale: 1.2
};

// Variables de audio
let audioContext;
let speechSynthesis;
let sounds = {
  correct: null,
  incorrect: null,
  instruction: null
};

// Variables de UI
let instructionText = '';
let feedbackMessage = '';
let showFeedback = false;
let feedbackTimer = 0;

// Configuración del canvas
const CANVAS_WIDTH = 600;
const CANVAS_HEIGHT = 400;

// Colores constantes - Estilo Kawaii
const COLORS = {
  right: '#ff1744', // Rojo brillante para derecha
  left: '#2196f3',  // Azul brillante para izquierda
  skin: '#ffdbcb',  // Piel más suave y rosada
  hair: '#8e24aa',  // Cabello púrpura kawaii
  shirt: '#e91e63', // Camisa rosa kawaii
  background: '#f3e5f5', // Fondo lavanda suave
  cheeks: '#ff8a80', // Mejillas rosadas
  eyeWhite: '#ffffff',
  eyeBlue: '#42a5f5',
  eyeHighlight: '#ffffff'
};

function setup() {
  let canvas = createCanvas(CANVAS_WIDTH, CANVAS_HEIGHT);
  canvas.parent('juego');
  
  // Inicializar audio
  initializeAudio();
  
  // Configurar posición inicial del personaje
  character.x = width / 2;
  character.y = height / 2;
  
  // Event listeners
  setupEventListeners();
  
  // Mostrar pantalla inicial
  showStartScreen();
}

function draw() {
  background(COLORS.background);
  
  switch(gameState) {
    case 'menu':
      drawStartScreen();
      break;
    case 'playing':
      drawGame();
      break;
    case 'feedback':
      drawGame();
      drawFeedback();
      break;
    case 'gameOver':
      drawGameOver();
      break;
  }
}

function drawStartScreen() {
  textAlign(CENTER, CENTER);
  textSize(32);
  fill(25, 118, 210);
  text('¡Bienvenido al Juego de Orientación!', width/2, height/2 - 60);
  
  textSize(18);
  fill(100);
  text('Haz clic en "Comenzar Juego" para empezar', width/2, height/2 + 20);
  
  // Mostrar ejemplo de colores
  textSize(16);
  fill(COLORS.right);
  text('🔴 ROJO = DERECHA', width/2 - 100, height/2 + 60);
  
  fill(COLORS.left);
  text('🔵 AZUL = IZQUIERDA', width/2 + 100, height/2 + 60);
}

function drawGame() {
  // Dibujar personaje
  drawCharacter();
  
  // Dibujar áreas clickeables (solo para debug - invisible en juego real)
  if (currentLevel === 1) {
    drawHandAreas();
  }
}

function drawCharacter() {
  push();
  translate(character.x, character.y);
  scale(character.scale);
  
  // Dibujar según el personaje seleccionado y orientación
  switch(currentCharacter) {
    case 'kawaii':
      drawKawaiiCharacter();
      break;
    case 'goku':
      drawGokuCharacter();
      break;
    case 'pikachu':
      drawPikachuCharacter();
      break;
    case 'custom':
      drawCustomCharacter();
      break;
    default:
      drawKawaiiCharacter();
      break;
  }
  
  pop();
}

function drawKawaiiCharacter() {
  // Dibujar según orientación
  switch(character.orientation) {
    case 'front':
      drawAnimeCharacterFront();
      break;
    case 'back':
      drawAnimeCharacterBack();
      break;
    case 'leftProfile':
      drawAnimeCharacterLeftProfile();
      break;
    case 'rightProfile':
      drawAnimeCharacterRightProfile();
      break;
    case 'threeFourthLeft':
      drawAnimeCharacterThreeFourthLeft();
      break;
    case 'threeFourthRight':
      drawAnimeCharacterThreeFourthRight();
      break;
  }
}

// Funciones para dibujar personaje estilo kawaii súper lindo
function drawAnimeCharacterFront() {
  // Cabeza más grande y redonda (kawaii)
  fill(COLORS.skin);
  ellipse(0, -35, 85, 90);
  
  // Cabello kawaii con coletas
  fill(COLORS.hair);
  // Coletas laterales
  ellipse(-35, -50, 30, 35);
  ellipse(35, -50, 30, 35);
  // Cabello principal suave
  ellipse(0, -65, 70, 45);
  ellipse(-20, -70, 25, 30);
  ellipse(20, -70, 25, 30);
  
  // Ojos ENORMES estilo kawaii
  fill(COLORS.eyeWhite);
  ellipse(-18, -40, 28, 32);
  ellipse(18, -40, 28, 32);
  
  // Pupilas grandes y brillantes
  fill(COLORS.eyeBlue);
  ellipse(-18, -38, 20, 24);
  ellipse(18, -38, 20, 24);
  
  // Múltiples brillos en los ojos (súper kawaii)
  fill(COLORS.eyeHighlight);
  ellipse(-15, -42, 8, 10);
  ellipse(21, -42, 8, 10);
  ellipse(-20, -35, 4, 5);
  ellipse(15, -35, 4, 5);
  
  // Pestañas largas
  stroke(0);
  strokeWeight(2);
  line(-25, -45, -30, -48);
  line(-22, -48, -26, -52);
  line(-14, -48, -16, -52);
  line(25, -45, 30, -48);
  line(22, -48, 26, -52);
  line(14, -48, 16, -52);
  noStroke();
  
  // Mejillas rosadas kawaii
  fill(COLORS.cheeks);
  ellipse(-30, -25, 15, 12);
  ellipse(30, -25, 15, 12);
  
  // Nariz diminuta (solo un puntito)
  fill(COLORS.cheeks);
  ellipse(0, -30, 2, 2);
  
  // Sonrisa kawaii
  noFill();
  stroke(COLORS.cheeks);
  strokeWeight(3);
  arc(0, -20, 20, 15, 0, PI);
  noStroke();
  
  // Cuerpo más pequeño y lindo
  fill(COLORS.shirt);
  ellipse(0, 25, 80, 95);
  
  // Corazoncito en la camisa
  fill(255, 182, 193);
  // Corazón simple
  ellipse(-5, 15, 8, 8);
  ellipse(5, 15, 8, 8);
  triangle(-8, 18, 8, 18, 0, 28);
  
  // Brazos y manos
  drawAnimeArms('front');
}

function drawAnimeCharacterBack() {
  // Cabeza kawaii desde atrás
  fill(COLORS.skin);
  ellipse(0, -35, 85, 90);
  
  // Cabello kawaii desde atrás con coletas
  fill(COLORS.hair);
  ellipse(0, -35, 90, 95);
  // Coletas visibles desde atrás
  ellipse(-40, -50, 35, 40);
  ellipse(40, -50, 35, 40);
  // Cabello principal
  ellipse(0, -65, 75, 50);
  ellipse(-25, -70, 30, 35);
  ellipse(25, -70, 30, 35);
  
  // Cuerpo kawaii
  fill(COLORS.shirt);
  ellipse(0, 25, 80, 95);
  
  // Brazos desde atrás
  drawAnimeArms('back');
}

function drawAnimeCharacterLeftProfile() {
  // Cabeza kawaii de perfil
  fill(COLORS.skin);
  ellipse(0, -35, 75, 85);
  
  // Cabello kawaii de perfil con coleta
  fill(COLORS.hair);
  ellipse(-10, -65, 45, 55);
  ellipse(20, -70, 40, 50);
  ellipse(-20, -50, 30, 35);
  // Coleta visible
  ellipse(35, -45, 25, 30);
  
  // Ojo ENORME kawaii visible
  fill(COLORS.eyeWhite);
  ellipse(12, -40, 24, 28);
  fill(COLORS.eyeBlue);
  ellipse(12, -38, 18, 22);
  fill(COLORS.eyeHighlight);
  ellipse(15, -42, 6, 8);
  ellipse(10, -35, 3, 4);
  
  // Pestañas kawaii
  stroke(0);
  strokeWeight(2);
  line(20, -45, 25, -48);
  line(18, -48, 22, -52);
  noStroke();
  
  // Mejilla rosada
  fill(COLORS.cheeks);
  ellipse(25, -25, 12, 10);
  
  // Nariz diminuta
  fill(COLORS.cheeks);
  ellipse(18, -30, 2, 2);
  
  // Sonrisa kawaii de perfil
  noFill();
  stroke(COLORS.cheeks);
  strokeWeight(2);
  arc(22, -20, 15, 12, 0, PI);
  noStroke();
  
  // Cuerpo kawaii
  fill(COLORS.shirt);
  ellipse(0, 25, 80, 95);
  
  drawAnimeArms('leftProfile');
}

function drawAnimeCharacterRightProfile() {
  // Cabeza kawaii de perfil (espejo)
  fill(COLORS.skin);
  ellipse(0, -35, 75, 85);
  
  // Cabello kawaii de perfil con coleta
  fill(COLORS.hair);
  ellipse(10, -65, 45, 55);
  ellipse(-20, -70, 40, 50);
  ellipse(20, -50, 30, 35);
  // Coleta visible
  ellipse(-35, -45, 25, 30);
  
  // Ojo ENORME kawaii visible
  fill(COLORS.eyeWhite);
  ellipse(-12, -40, 24, 28);
  fill(COLORS.eyeBlue);
  ellipse(-12, -38, 18, 22);
  fill(COLORS.eyeHighlight);
  ellipse(-15, -42, 6, 8);
  ellipse(-10, -35, 3, 4);
  
  // Pestañas kawaii
  stroke(0);
  strokeWeight(2);
  line(-20, -45, -25, -48);
  line(-18, -48, -22, -52);
  noStroke();
  
  // Mejilla rosada
  fill(COLORS.cheeks);
  ellipse(-25, -25, 12, 10);
  
  // Nariz diminuta
  fill(COLORS.cheeks);
  ellipse(-18, -30, 2, 2);
  
  // Sonrisa kawaii de perfil
  noFill();
  stroke(COLORS.cheeks);
  strokeWeight(2);
  arc(-22, -20, 15, 12, 0, PI);
  noStroke();
  
  // Cuerpo kawaii
  fill(COLORS.shirt);
  ellipse(0, 25, 80, 95);
  
  drawAnimeArms('rightProfile');
}

function drawAnimeCharacterThreeFourthLeft() {
  // Vista 3/4 kawaii hacia la izquierda
  fill(COLORS.skin);
  ellipse(-5, -35, 80, 85);
  
  // Cabello kawaii 3/4
  fill(COLORS.hair);
  ellipse(-15, -65, 40, 50);
  ellipse(10, -70, 35, 45);
  ellipse(-25, -55, 30, 35);
  // Coleta parcialmente visible
  ellipse(30, -48, 20, 25);
  
  // Ojos kawaii (ambos visibles pero uno más pequeño)
  fill(COLORS.eyeWhite);
  ellipse(-8, -40, 26, 30);
  ellipse(15, -42, 20, 24);
  
  fill(COLORS.eyeBlue);
  ellipse(-8, -38, 18, 22);
  ellipse(15, -40, 14, 18);
  
  fill(COLORS.eyeHighlight);
  ellipse(-5, -42, 6, 8);
  ellipse(17, -43, 4, 6);
  ellipse(-10, -35, 3, 4);
  ellipse(13, -37, 2, 3);
  
  // Mejillas kawaii
  fill(COLORS.cheeks);
  ellipse(-25, -25, 12, 10);
  ellipse(20, -27, 10, 8);
  
  // Nariz diminuta
  fill(COLORS.cheeks);
  ellipse(5, -30, 2, 2);
  
  // Sonrisa kawaii 3/4
  noFill();
  stroke(COLORS.cheeks);
  strokeWeight(2);
  arc(0, -20, 18, 12, 0, PI);
  noStroke();
  
  // Cuerpo kawaii
  fill(COLORS.shirt);
  ellipse(0, 25, 80, 95);
  
  drawAnimeArms('threeFourthLeft');
}

function drawAnimeCharacterThreeFourthRight() {
  // Vista 3/4 kawaii hacia la derecha (espejo)
  fill(COLORS.skin);
  ellipse(5, -35, 80, 85);
  
  // Cabello kawaii 3/4
  fill(COLORS.hair);
  ellipse(15, -65, 40, 50);
  ellipse(-10, -70, 35, 45);
  ellipse(25, -55, 30, 35);
  // Coleta parcialmente visible
  ellipse(-30, -48, 20, 25);
  
  // Ojos kawaii (ambos visibles pero uno más pequeño)
  fill(COLORS.eyeWhite);
  ellipse(8, -40, 26, 30);
  ellipse(-15, -42, 20, 24);
  
  fill(COLORS.eyeBlue);
  ellipse(8, -38, 18, 22);
  ellipse(-15, -40, 14, 18);
  
  fill(COLORS.eyeHighlight);
  ellipse(5, -42, 6, 8);
  ellipse(-17, -43, 4, 6);
  ellipse(10, -35, 3, 4);
  ellipse(-13, -37, 2, 3);
  
  // Mejillas kawaii
  fill(COLORS.cheeks);
  ellipse(25, -25, 12, 10);
  ellipse(-20, -27, 10, 8);
  
  // Nariz diminuta
  fill(COLORS.cheeks);
  ellipse(-5, -30, 2, 2);
  
  // Sonrisa kawaii 3/4
  noFill();
  stroke(COLORS.cheeks);
  strokeWeight(2);
  arc(0, -20, 18, 12, 0, PI);
  noStroke();
  
  // Cuerpo kawaii
  fill(COLORS.shirt);
  ellipse(0, 25, 80, 95);
  
  drawAnimeArms('threeFourthRight');
}

function drawAnimeArms(view) {
  // Configurar áreas clickeables según la vista
  setupHandAreas(view);
  
  // Brazos más grandes y estilo anime
  fill(COLORS.skin);
  
  if (view === 'front' || view === 'back') {
    // Brazo izquierdo del personaje (derecha en pantalla)
    ellipse(40, 10, 18, 70);
    // Mano izquierda con pulsera azul
    drawAnimeHand(50, 50, 'left');
    
    // Brazo derecho del personaje (izquierda en pantalla)
    ellipse(-40, 10, 18, 70);
    // Mano derecha con pulsera roja
    drawAnimeHand(-50, 50, 'right');
    
  } else if (view === 'leftProfile') {
    // Vista de perfil izquierdo - brazo derecho visible al frente
    ellipse(-30, 10, 18, 70);
    drawAnimeHand(-40, 50, 'right');
    
    // Brazo izquierdo parcialmente visible atrás
    ellipse(20, 15, 15, 60);
    drawAnimeHand(30, 55, 'left');
    
  } else if (view === 'rightProfile') {
    // Vista de perfil derecho - brazo izquierdo visible al frente
    ellipse(30, 10, 18, 70);
    drawAnimeHand(40, 50, 'left');
    
    // Brazo derecho parcialmente visible atrás
    ellipse(-20, 15, 15, 60);
    drawAnimeHand(-30, 55, 'right');
    
  } else if (view === 'threeFourthLeft') {
    // Vista 3/4 izquierda
    ellipse(35, 8, 18, 70);
    drawAnimeHand(45, 48, 'left');
    
    ellipse(-25, 12, 16, 65);
    drawAnimeHand(-35, 52, 'right');
    
  } else if (view === 'threeFourthRight') {
    // Vista 3/4 derecha
    ellipse(-35, 8, 18, 70);
    drawAnimeHand(-45, 48, 'right');
    
    ellipse(25, 12, 16, 65);
    drawAnimeHand(35, 52, 'left');
  }
}

function drawAnimeHand(x, y, hand) {
  // Mano kawaii más grande y linda
  fill(COLORS.skin);
  ellipse(x, y, 28, 32);
  
  // Dedos kawaii más redondeados
  fill(COLORS.skin);
  ellipse(x - 8, y - 12, 7, 14);
  ellipse(x - 3, y - 14, 7, 16);
  ellipse(x + 2, y - 14, 7, 16);
  ellipse(x + 7, y - 12, 7, 14);
  
  // Pulsera kawaii súper visible con color según nivel de dificultad
  if (currentLevel === 1) {
    // Nivel fácil: pulseras MUY visibles y kawaii
    strokeWeight(10);
    stroke(hand === 'right' ? COLORS.right : COLORS.left);
    noFill();
    ellipse(x, y - 3, 32, 16);
    noStroke();
    
    // Brillo kawaii en la pulsera
    strokeWeight(4);
    stroke(255, 255, 255, 200);
    ellipse(x, y - 3, 28, 12);
    noStroke();
    
    // Estrellitas kawaii en la pulsera
    fill(255, 255, 255, 180);
    textAlign(CENTER, CENTER);
    textSize(8);
    text('✨', x - 8, y - 3);
    text('✨', x + 8, y - 3);
    
  } else if (currentLevel === 2) {
    // Nivel medio: pulseras visibles pero menos brillantes
    strokeWeight(7);
    stroke(hand === 'right' ? COLORS.right : COLORS.left);
    noFill();
    ellipse(x, y - 3, 28, 14);
    noStroke();
    
    // Brillo sutil
    strokeWeight(2);
    stroke(255, 255, 255, 100);
    ellipse(x, y - 3, 24, 10);
    noStroke();
  }
  // Nivel difícil: sin pulseras
}

function setupHandAreas(view) {
  const baseX = character.x;
  const baseY = character.y;
  const scale = character.scale;
  const handSize = 35; // Tamaño del área clickeable
  
  if (view === 'front' || view === 'back') {
    // Mano izquierda del personaje (derecha en pantalla)
    character.leftHandArea = {
      x: baseX + (50 * scale) - handSize/2,
      y: baseY + (50 * scale) - handSize/2,
      width: handSize,
      height: handSize
    };
    
    // Mano derecha del personaje (izquierda en pantalla)
    character.rightHandArea = {
      x: baseX + (-50 * scale) - handSize/2,
      y: baseY + (50 * scale) - handSize/2,
      width: handSize,
      height: handSize
    };
    
  } else if (view === 'leftProfile') {
    // Mano derecha visible al frente
    character.rightHandArea = {
      x: baseX + (-40 * scale) - handSize/2,
      y: baseY + (50 * scale) - handSize/2,
      width: handSize,
      height: handSize
    };
    
    // Mano izquierda atrás
    character.leftHandArea = {
      x: baseX + (30 * scale) - handSize/2,
      y: baseY + (55 * scale) - handSize/2,
      width: handSize,
      height: handSize
    };
    
  } else if (view === 'rightProfile') {
    // Mano izquierda visible al frente
    character.leftHandArea = {
      x: baseX + (40 * scale) - handSize/2,
      y: baseY + (50 * scale) - handSize/2,
      width: handSize,
      height: handSize
    };
    
    // Mano derecha atrás
    character.rightHandArea = {
      x: baseX + (-30 * scale) - handSize/2,
      y: baseY + (55 * scale) - handSize/2,
      width: handSize,
      height: handSize
    };
    
  } else if (view === 'threeFourthLeft') {
    // Vista 3/4 izquierda
    character.leftHandArea = {
      x: baseX + (45 * scale) - handSize/2,
      y: baseY + (48 * scale) - handSize/2,
      width: handSize,
      height: handSize
    };
    
    character.rightHandArea = {
      x: baseX + (-35 * scale) - handSize/2,
      y: baseY + (52 * scale) - handSize/2,
      width: handSize,
      height: handSize
    };
    
  } else if (view === 'threeFourthRight') {
    // Vista 3/4 derecha
    character.rightHandArea = {
      x: baseX + (-45 * scale) - handSize/2,
      y: baseY + (48 * scale) - handSize/2,
      width: handSize,
      height: handSize
    };
    
    character.leftHandArea = {
      x: baseX + (35 * scale) - handSize/2,
      y: baseY + (52 * scale) - handSize/2,
      width: handSize,
      height: handSize
    };
  }
}

function drawHandAreas() {
  // Solo para debug - mostrar áreas clickeables
  if (currentLevel === 1) {
    fill(255, 0, 0, 50);
    rect(character.rightHandArea.x, character.rightHandArea.y, 
         character.rightHandArea.width, character.rightHandArea.height);
    
    fill(0, 0, 255, 50);
    rect(character.leftHandArea.x, character.leftHandArea.y, 
         character.leftHandArea.width, character.leftHandArea.height);
  }
}

function drawFeedback() {
  if (showFeedback) {
    // Solo animaciones visuales, sin texto superpuesto
    if (feedbackMessage.includes('Muy bien')) {
      // Animación en la mano correcta
      animateCorrectHand();
    } else {
      // Mostrar la mano correcta
      highlightCorrectHand();
    }
  }
}

function animateCorrectHand() {
  // Efecto de brillo en la mano correcta
  let handArea = character.targetHand === 'right' ? character.rightHandArea : character.leftHandArea;
  
  push();
  fill(255, 255, 0, 150 + sin(millis() * 0.01) * 100);
  ellipse(handArea.x + handArea.width/2, handArea.y + handArea.height/2, 40, 40);
  pop();
}

function highlightCorrectHand() {
  // Resaltar la mano correcta
  let handArea = character.targetHand === 'right' ? character.rightHandArea : character.leftHandArea;
  let color = character.targetHand === 'right' ? COLORS.right : COLORS.left;
  
  push();
  strokeWeight(4);
  stroke(color);
  noFill();
  ellipse(handArea.x + handArea.width/2, handArea.y + handArea.height/2, 35, 35);
  pop();
}

function drawGameOver() {
  textAlign(CENTER, CENTER);
  textSize(32);
  fill(25, 118, 210);
  text('¡Juego Terminado!', width/2, height/2 - 80);
  
  textSize(24);
  fill(100);
  text(`Puntaje Final: ${score}/${maxRounds}`, width/2, height/2 - 20);
  
  // Mensaje motivador
  let message = '';
  let percentage = (score / maxRounds) * 100;
  
  if (percentage >= 90) {
    message = '¡Excelente! 🏆 ¡Eres un experto en orientación!';
  } else if (percentage >= 70) {
    message = '¡Muy bien! 🌟 ¡Sigue practicando!';
  } else if (percentage >= 50) {
    message = '¡Buen trabajo! 👍 ¡Cada vez mejor!';
  } else {
    message = '¡Sigue intentando! 💪 ¡La práctica hace al maestro!';
  }
  
  textSize(18);
  fill(76, 175, 80);
  text(message, width/2, height/2 + 30);
  
  textSize(16);
  fill(100);
  text('Haz clic en "Comenzar Juego" para jugar otra vez', width/2, height/2 + 80);
}

function mousePressed() {
  if (gameState === 'playing') {
    // Solo procesar clicks si están dentro del canvas
    if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
      checkHandClick(mouseX, mouseY);
    }
  }
}

function checkHandClick(x, y) {
  let clickedCorrect = false;
  let clickedAnywhere = false;
  
  // Verificar si hizo clic en alguna de las manos (solo para detectar si jugó)
  if (isPointInRect(x, y, character.rightHandArea) || isPointInRect(x, y, character.leftHandArea)) {
    clickedAnywhere = true;
    
    // Verificar si hizo clic en la mano correcta
    if (character.targetHand === 'right') {
      if (isPointInRect(x, y, character.rightHandArea)) {
        clickedCorrect = true;
      }
    } else {
      if (isPointInRect(x, y, character.leftHandArea)) {
        clickedCorrect = true;
      }
    }
  }
  
  // Solo procesar respuesta si hizo clic en una mano
  if (clickedAnywhere) {
    processAnswer(clickedCorrect);
  }
}

function isPointInRect(x, y, rect) {
  return x >= rect.x && x <= rect.x + rect.width &&
         y >= rect.y && y <= rect.y + rect.height;
}

function processAnswer(correct) {
  gameState = 'feedback';
  showFeedback = true;
  feedbackTimer = millis();
  
  if (correct) {
    score++;
    feedbackMessage = `¡Muy bien! Esta es la mano ${character.targetHand === 'right' ? 'derecha' : 'izquierda'}`;
    playSound('correct');
    speakText(feedbackMessage);
    updateInstruction('¡Correcto! 🎉 ' + feedbackMessage, 'correct');
  } else {
    feedbackMessage = `Esta es la mano ${character.targetHand === 'right' ? 'derecha' : 'izquierda'}`;
    playSound('incorrect');
    speakText(feedbackMessage);
    updateInstruction('❌ ' + feedbackMessage, 'incorrect');
  }
  
  // Continuar después de 2 segundos (más rápido)
  setTimeout(() => {
    showFeedback = false;
    nextRound();
  }, 2000);
}

function nextRound() {
  round++;
  
  if (round >= maxRounds) {
    endGame();
    return;
  }
  
  // Configurar nueva ronda
  setupNewRound();
  gameState = 'playing';
}

function setupNewRound() {
  // Seleccionar orientación aleatoria
  const orientations = ['front', 'back', 'leftProfile', 'rightProfile', 'threeFourthLeft', 'threeFourthRight'];
  character.orientation = random(orientations);
  
  // Seleccionar mano objetivo aleatoria
  character.targetHand = random(['left', 'right']);
  
  // Actualizar UI
  updateRoundInfo();
  
  // Dar instrucción
  giveInstruction();
}

function giveInstruction() {
  const handText = character.targetHand === 'right' ? 'derecha' : 'izquierda';
  const instruction = `Haz clic en mi mano ${handText}`;
  
  updateInstruction(instruction, character.targetHand);
  
  // Reproducir instrucción por voz
  setTimeout(() => {
    speakText(instruction);
  }, 500);
}

function updateInstruction(text, type) {
  const instructionElement = document.getElementById('instruccion');
  instructionElement.textContent = text;
  
  // Aplicar estilo según el tipo
  instructionElement.className = 'instruccion-texto';
  if (type === 'right') {
    instructionElement.classList.add('instruccion-derecha');
  } else if (type === 'left') {
    instructionElement.classList.add('instruccion-izquierda');
  } else if (type === 'correct') {
    instructionElement.classList.add('feedback-correcto');
  } else if (type === 'incorrect') {
    instructionElement.classList.add('feedback-incorrecto');
  }
}

function updateRoundInfo() {
  document.getElementById('puntos').textContent = score;
  document.getElementById('ronda').textContent = round + 1;
}

function startGame() {
  // Resetear variables
  score = 0;
  round = 0;
  gameState = 'playing';
  
  // Configurar nivel
  currentLevel = parseInt(document.getElementById('nivel').value);
  
  // Configurar primera ronda
  setupNewRound();
  
  // Ocultar controles durante el juego
  document.getElementById('controles').style.display = 'none';
}

function endGame() {
  gameState = 'gameOver';
  
  // Mostrar controles nuevamente
  document.getElementById('controles').style.display = 'flex';
  
  // Limpiar instrucción
  document.getElementById('instruccion').textContent = '';
  document.getElementById('instruccion').className = 'instruccion-texto';
}

function showStartScreen() {
  gameState = 'menu';
  document.getElementById('controles').style.display = 'flex';
  document.getElementById('instruccion').textContent = '';
}

// Funciones de audio
function initializeAudio() {
  // Verificar soporte de Web Speech API
  if ('speechSynthesis' in window) {
    speechSynthesis = window.speechSynthesis;
  }
  
  // Crear sonidos sintéticos simples
  sounds.correct = createCorrectSound();
  sounds.incorrect = createIncorrectSound();
}

function createCorrectSound() {
  // Sonido de acierto usando Web Audio API
  return () => {
    if (getAudioContext().state !== 'running') {
      getAudioContext().resume();
    }
    
    const oscillator = getAudioContext().createOscillator();
    const gainNode = getAudioContext().createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(getAudioContext().destination);
    
    oscillator.frequency.setValueAtTime(523.25, getAudioContext().currentTime); // Do
    oscillator.frequency.setValueAtTime(659.25, getAudioContext().currentTime + 0.1); // Mi
    oscillator.frequency.setValueAtTime(783.99, getAudioContext().currentTime + 0.2); // Sol
    
    gainNode.gain.setValueAtTime(0.3, getAudioContext().currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, getAudioContext().currentTime + 0.5);
    
    oscillator.start(getAudioContext().currentTime);
    oscillator.stop(getAudioContext().currentTime + 0.5);
  };
}

function createIncorrectSound() {
  // Sonido de error
  return () => {
    if (getAudioContext().state !== 'running') {
      getAudioContext().resume();
    }
    
    const oscillator = getAudioContext().createOscillator();
    const gainNode = getAudioContext().createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(getAudioContext().destination);
    
    oscillator.frequency.setValueAtTime(200, getAudioContext().currentTime);
    oscillator.frequency.setValueAtTime(150, getAudioContext().currentTime + 0.1);
    
    gainNode.gain.setValueAtTime(0.2, getAudioContext().currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, getAudioContext().currentTime + 0.3);
    
    oscillator.start(getAudioContext().currentTime);
    oscillator.stop(getAudioContext().currentTime + 0.3);
  };
}

function playSound(type) {
  if (sounds[type]) {
    sounds[type]();
  }
}

function speakText(text) {
  if (speechSynthesis && currentLevel <= 2) {
    // Cancelar cualquier síntesis en curso
    speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES';
    utterance.rate = 0.8;
    utterance.pitch = 1.2;
    utterance.volume = 0.8;
    
    speechSynthesis.speak(utterance);
  }
}

// Event listeners
function setupEventListeners() {
  // Selector de personaje
  document.getElementById('personaje').addEventListener('change', (e) => {
    currentCharacter = e.target.value;
    if (currentCharacter === 'custom') {
      document.getElementById('custom-character').style.display = 'block';
    } else {
      document.getElementById('custom-character').style.display = 'none';
    }
  });
  
  // Upload de imagen personalizada
  document.getElementById('character-upload').addEventListener('change', handleImageUpload);
  
  // Aplicar personaje personalizado
  document.getElementById('apply-custom').addEventListener('click', applyCustomCharacter);
  
  // Botón comenzar
  document.getElementById('comenzar').addEventListener('click', () => {
    if (getAudioContext().state !== 'running') {
      getAudioContext().resume();
    }
    startGame();
  });
  
  // Botón tutorial
  document.getElementById('tutorial').addEventListener('click', () => {
    document.getElementById('modal-tutorial').style.display = 'block';
  });
  
  // Modal de ayuda
  const modalAyuda = document.getElementById('modal-ayuda');
  const btnAyuda = document.getElementById('ayuda');
  const cerrarAyuda = document.querySelector('.cerrar');
  
  btnAyuda.addEventListener('click', () => {
    modalAyuda.style.display = 'block';
  });
  
  cerrarAyuda.addEventListener('click', () => {
    modalAyuda.style.display = 'none';
  });
  
  // Modal de tutorial
  const modalTutorial = document.getElementById('modal-tutorial');
  const cerrarTutorial = document.querySelector('.cerrar-tutorial');
  
  cerrarTutorial.addEventListener('click', () => {
    modalTutorial.style.display = 'none';
  });
  
  // Cerrar modales al hacer clic fuera
  window.addEventListener('click', (event) => {
    if (event.target === modalAyuda) {
      modalAyuda.style.display = 'none';
    }
    if (event.target === modalTutorial) {
      modalTutorial.style.display = 'none';
    }
  });
}

// Función para el tutorial
function siguientePaso() {
  // Implementar pasos del tutorial si es necesario
  document.getElementById('modal-tutorial').style.display = 'none';
}

// Funciones para manejo de personajes
function handleImageUpload(event) {
  const file = event.target.files[0];
  if (file && file.type.startsWith('image/')) {
    const reader = new FileReader();
    reader.onload = function(e) {
      const preview = document.getElementById('upload-preview');
      preview.innerHTML = `<img src="${e.target.result}" alt="Personaje personalizado">`;
      document.getElementById('apply-custom').style.display = 'block';
      customCharacterImage = e.target.result;
    };
    reader.readAsDataURL(file);
  }
}

function applyCustomCharacter() {
  if (customCharacterImage) {
    currentCharacter = 'custom';
    document.getElementById('personaje').value = 'custom';
    alert('¡Personaje personalizado aplicado! 🎉');
  }
}

// Funciones para dibujar diferentes personajes
function drawGokuCharacter() {
  // Dibujar según orientación - estilo Goku
  switch(character.orientation) {
    case 'front':
      drawGokuFront();
      break;
    case 'back':
      drawGokuBack();
      break;
    case 'leftProfile':
      drawGokuLeftProfile();
      break;
    case 'rightProfile':
      drawGokuRightProfile();
      break;
    case 'threeFourthLeft':
      drawGokuThreeFourthLeft();
      break;
    case 'threeFourthRight':
      drawGokuThreeFourthRight();
      break;
  }
}

function drawPikachuCharacter() {
  // Dibujar según orientación - estilo Pikachu
  switch(character.orientation) {
    case 'front':
      drawPikachuFront();
      break;
    case 'back':
      drawPikachuBack();
      break;
    case 'leftProfile':
      drawPikachuLeftProfile();
      break;
    case 'rightProfile':
      drawPikachuRightProfile();
      break;
    case 'threeFourthLeft':
      drawPikachuThreeFourthLeft();
      break;
    case 'threeFourthRight':
      drawPikachuThreeFourthRight();
      break;
  }
}

function drawCustomCharacter() {
  // Para personaje personalizado, usar la imagen subida
  if (customCharacterImage) {
    // Dibujar imagen personalizada (simplificado)
    fill(255, 200, 200);
    ellipse(0, -35, 80, 85);
    
    // Texto indicativo
    fill(0);
    textAlign(CENTER, CENTER);
    textSize(12);
    text('Personaje\nPersonalizado', 0, -35);
  } else {
    // Fallback al kawaii si no hay imagen
    drawKawaiiCharacter();
  }
  
  // Siempre dibujar brazos para las pulseras
  drawAnimeArms(character.orientation);
}

// Funciones específicas para Goku
function drawGokuFront() {
  // Cabeza
  fill('#fdbcb4');
  ellipse(0, -35, 75, 80);
  
  // Cabello spiky naranja/negro
  fill('#2c1810');
  // Mechones principales spiky
  triangle(-20, -70, -10, -85, 0, -75);
  triangle(0, -75, 10, -85, 20, -70);
  triangle(-30, -60, -20, -75, -10, -65);
  triangle(10, -65, 20, -75, 30, -60);
  triangle(-15, -75, -5, -90, 5, -80);
  
  // Ojos determinados
  fill(255);
  ellipse(-12, -40, 16, 18);
  ellipse(12, -40, 16, 18);
  
  fill(0);
  ellipse(-12, -38, 10, 12);
  ellipse(12, -38, 10, 12);
  
  // Cejas gruesas
  fill('#2c1810');
  rect(-18, -50, 12, 3);
  rect(6, -50, 12, 3);
  
  // Sonrisa confiada
  noFill();
  stroke(0);
  strokeWeight(2);
  arc(0, -25, 20, 15, 0, PI);
  noStroke();
  
  // Gi naranja
  fill('#ff6b35');
  ellipse(0, 25, 80, 95);
  
  // Símbolo en el gi
  fill('#1e3a8a');
  textAlign(CENTER, CENTER);
  textSize(20);
  text('悟', 0, 20);
  
  drawAnimeArms('front');
}

function drawGokuBack() {
  // Cabeza desde atrás
  fill('#fdbcb4');
  ellipse(0, -35, 75, 80);
  
  // Cabello desde atrás
  fill('#2c1810');
  ellipse(0, -35, 80, 85);
  // Mechones traseros spiky
  triangle(-25, -65, -15, -80, -5, -70);
  triangle(5, -70, 15, -80, 25, -65);
  triangle(-10, -75, 0, -85, 10, -75);
  
  // Gi naranja
  fill('#ff6b35');
  ellipse(0, 25, 80, 95);
  
  drawAnimeArms('back');
}

// Funciones específicas para Pikachu
function drawPikachuFront() {
  // Cabeza amarilla redonda
  fill('#ffde00');
  ellipse(0, -30, 90, 85);
  
  // Orejas puntiagudas
  fill('#ffde00');
  triangle(-25, -65, -15, -85, -5, -70);
  triangle(5, -70, 15, -85, 25, -65);
  
  // Puntas negras de las orejas
  fill('#000');
  triangle(-20, -75, -15, -85, -10, -78);
  triangle(10, -78, 15, -85, 20, -75);
  
  // Ojos grandes y redondos
  fill('#000');
  ellipse(-15, -35, 12, 15);
  ellipse(15, -35, 12, 15);
  
  // Brillo en los ojos
  fill('#fff');
  ellipse(-12, -38, 4, 6);
  ellipse(18, -38, 4, 6);
  
  // Mejillas rojas circulares
  fill('#ff6b6b');
  ellipse(-30, -25, 15, 12);
  ellipse(30, -25, 15, 12);
  
  // Nariz pequeña
  fill('#000');
  ellipse(0, -28, 3, 2);
  
  // Boca sonriente
  noFill();
  stroke('#000');
  strokeWeight(2);
  arc(0, -20, 15, 10, 0, PI);
  noStroke();
  
  // Cuerpo amarillo más pequeño
  fill('#ffde00');
  ellipse(0, 25, 70, 85);
  
  // Rayas en la espalda (visibles de frente)
  fill('#8b4513');
  rect(-25, 10, 50, 3);
  rect(-25, 20, 50, 3);
  
  drawAnimeArms('front');
}

function drawPikachuBack() {
  // Cabeza desde atrás
  fill('#ffde00');
  ellipse(0, -30, 90, 85);
  
  // Orejas desde atrás
  fill('#ffde00');
  triangle(-30, -60, -20, -80, -10, -65);
  triangle(10, -65, 20, -80, 30, -60);
  
  // Cuerpo
  fill('#ffde00');
  ellipse(0, 25, 70, 85);
  
  // Rayas características en la espalda
  fill('#8b4513');
  rect(-25, 5, 50, 4);
  rect(-25, 15, 50, 4);
  rect(-25, 25, 50, 4);
  
  drawAnimeArms('back');
}

// Funciones simplificadas para otros ángulos de Goku y Pikachu
function drawGokuLeftProfile() { drawGokuFront(); }
function drawGokuRightProfile() { drawGokuFront(); }
function drawGokuThreeFourthLeft() { drawGokuFront(); }
function drawGokuThreeFourthRight() { drawGokuFront(); }

function drawPikachuLeftProfile() { drawPikachuFront(); }
function drawPikachuRightProfile() { drawPikachuFront(); }
function drawPikachuThreeFourthLeft() { drawPikachuFront(); }
function drawPikachuThreeFourthRight() { drawPikachuFront(); }
