window.addEventListener('load', initScene);

// Posiciones alrededor de cada órbita
const meteors = [
  { x: 0, y: 0, z: -15 },
  { x: 0, y: 0, z: 15 },
  { x: 15, y: 0, z: 0 },
  { x: -15, y: 0, z: 0 },
  { x: 11, y: 0, z: 11 },
  { x: 11, y: 0, z: -11 },
  { x: -11, y: 0, z: -11 },
  { x: -11, y: 0, z: 11 }
];

let score = 0;

// Componente que elimina al Wendigo cuando la mira del rifle lo apunta
AFRAME.registerComponent('shootable', {
  init: function () {
    this.el.addEventListener('click', () => {
      this.el.parentNode.removeChild(this.el);
      score++;
      document.querySelector('a-text').setAttribute('value', `${score} CRIATURAS ELIMINADAS`);
    });
  }
});

function initScene() {
  let orbits = document.querySelectorAll('.orbit');

  orbits.forEach(orbit => {
    meteors.forEach(pos => {
      let monster = document.createElement('a-entity');
     let tamano = Math.random() * 2 + 3;
      monster.setAttribute('geometry', { primitive: 'plane', width: tamano, height: tamano });
      // Aquí aplicamos tu imagen WENDIGO.jpg precargada con id="MONSTRUOS"
      monster.setAttribute('material', { shader: 'flat', src: '#MONSTRUOS', side: "double", transparent: true, alphaTest: 0.5 });
           monster.setAttribute('class', 'monster');
      monster.setAttribute('shootable', '');
      monster.setAttribute('position', `${pos.x} ${pos.y} ${pos.z}`);

      orbit.appendChild(monster);
    });
  });

  const cursor = document.querySelector('[cursor]');
  if (cursor && cursor.components.raycaster) {
    cursor.components.raycaster.refreshObjects();
  }
}
