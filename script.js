
function f(x) {
    let expr = document.getElementById("funcion").value;
    return eval(expr);
}

function df(x) {
    let h = 1e-6;
    return (f(x + h) - f(x - h)) / (2 * h);
}

function print(texto) {
    document.getElementById("resultados").textContent += texto + "\n";
}

function reset() {
    document.getElementById("resultados").textContent = "";
}


function metodoBiseccion(a, b, tol) {
    let pasos = [];
    while (Math.abs(b - a) > tol) {
        let m = (a + b) / 2;
        pasos.push({a,b,m,fm: f(m)});
        if (f(a) * f(m) < 0) b = m;
        else a = m;
    }
    return pasos;
}

function metodoNewton(x0, tol) {
    let pasos = [];
    while (true) {
        let x1 = x0 - f(x0)/df(x0);
        pasos.push({x0,x1,fx1: f(x1)});
        if (Math.abs(x1 - x0) < tol) break;
        x0 = x1;
    }
    return pasos;
}

function metodoSecante(x0,x1,tol){
    let pasos = [];
    while(true){
        let x2 = x1 - f(x1)*(x1-x0)/(f(x1)-f(x0));
        pasos.push({x0,x1,x2,fx2:f(x2)});
        if(Math.abs(x2-x1)<tol) break;
        x0=x1; x1=x2;
    }
    return pasos;
}

function dibujarGrafico(pasos=[]) {
    let canvas = document.getElementById("grafico");
    let ctx = canvas.getContext("2d");
    ctx.clearRect(0,0,canvas.width,canvas.height);

    let minX=-10,maxX=10;
    let minY=Infinity,maxY=-Infinity;
    let puntos = [];
    for(let i=0;i<=canvas.width;i++){
        let x = minX + i*(maxX-minX)/canvas.width;
        let y = f(x);
        puntos.push({x,y});
        if(y<minY) minY=y;
        if(y>maxY) maxY=y;
    }

    function escX(x){ return (x-minX)/(maxX-minX)*canvas.width;}
    function escY(y){ return canvas.height - (y-minY)/(maxY-minY)*canvas.height;}
    ctx.beginPath();
    ctx.strokeStyle = "blue";
    ctx.lineWidth=2;
    puntos.forEach((p,i)=>{
        if(i==0) ctx.moveTo(escX(p.x),escY(p.y));
        else ctx.lineTo(escX(p.x),escY(p.y));
    });
    ctx.stroke();
    if(pasos.length>0){
        ctx.fillStyle="red";
        pasos.forEach(p=>{
            let x = p.m ?? p.x1 ?? p.x2 ?? p.x1 ?? p.x0;
            ctx.beginPath();
            ctx.arc(escX(x), escY(f(x)), 5, 0, 2*Math.PI);
            ctx.fill();
        });
    }
}

function mostrarTablaBiseccion(pasos){
    print("Índice | a        | b        | m        | f(m)");
    print("-------|----------|----------|----------|----------");
    pasos.forEach((p,i)=>{
        print(`${i.toString().padStart(5)} | ${p.a.toFixed(5)} | ${p.b.toFixed(5)} | ${p.m.toFixed(5)} | ${p.fm.toFixed(5)}`);
    });
}

function mostrarTablaNewton(pasos){
    print("Índice | x0       | x1       | f(x1)");
    print("-------|----------|----------|----------");
    pasos.forEach((p,i)=>{
        print(`${i.toString().padStart(5)} | ${p.x0.toFixed(5)} | ${p.x1.toFixed(5)} | ${p.fx1.toFixed(5)}`);
    });
}

function mostrarTablaSecante(pasos){
    print("Índice | x0       | x1       | x2       | f(x2)");
    print("-------|----------|----------|----------|----------");
    pasos.forEach((p,i)=>{
        print(`${i.toString().padStart(5)} | ${p.x0.toFixed(5)} | ${p.x1.toFixed(5)} | ${p.x2.toFixed(5)} | ${p.fx2.toFixed(5)}`);
    });
}

// --- Controlador ---
function resolver(metodo){
    reset();

    let a=parseFloat(document.getElementById("a").value);
    let b=parseFloat(document.getElementById("b").value);
    let x0=parseFloat(document.getElementById("x0").value);
    let x1=parseFloat(document.getElementById("x1").value);
    let tol=parseFloat(document.getElementById("tol").value);

    if(metodo=="biseccion" || metodo=="todo"){
        print("=== BISECCIÓN ===");
        let pasos = metodoBiseccion(a,b,tol);
        mostrarTablaBiseccion(pasos);
        dibujarGrafico(pasos);
        print("\n");
    }

    if(metodo=="newton" || metodo=="todo"){
        print("=== NEWTON-RAPHSON ===");
        let pasos = metodoNewton(x0,tol);
        mostrarTablaNewton(pasos);
        dibujarGrafico(pasos);
        print("\n");
    }

    if(metodo=="secante" || metodo=="todo"){
        print("=== SECANTE ===");
        let pasos = metodoSecante(x0,x1,tol);
        mostrarTablaSecante(pasos);
        dibujarGrafico(pasos);
        print("\n");
    }
}
