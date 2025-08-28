$().ready(function () {
    var canvas = $("#quadro")[0];
    var ctx = canvas.getContext("2d");
    var colisao = false;
    var pingpong = [];

    var obj = {
        "vx": 0,
        "vy": 0,
        "x": 10,
        "y": 50,
        "l": 15,
        "a": 60,
        "cor": "blue",
        atualiza: function () {
            this.x += this.vx;
            this.y += this.vy;
        },
        desenharObjeto: function () {
            if (colisao) {
                obj2.x = Math.random() * (canvas.width - obj2.l);
                obj2.y = Math.random() * (canvas.height - obj2.a);
            }
            else {
                ctx.fillStyle = this.cor;
            }
            ctx.fillRect(this.x, this.y, this.l, this.a);
        }
    }
    var obj2 = {
        "vx": 0,
        "vy": 0,
        "x": canvas.width - 28,
        "y": canvas.height / 2,
        "l": 8,
        "a": 45,
        "cor": "white",
        atualiza: function () {
            this.x += this.vx;
            this.y += this.vy;
        },
        desenharObjeto: function () {
            ctx.fillStyle = this.cor;
            ctx.fillRect(this.x, this.y, this.l, this.a);
        }
    }

    function detectaColisao(o1, o2) {
        var top1 = o1.y;
        var top2 = o2.y;
        var esq1 = o1.x;
        var esq2 = o2.x;
        var dir1 = o1.x + o1.l;
        var dir2 = o2.x + o2.l;
        var base1 = o1.y + o1.a;
        var base2 = o2.y + o2.a;
        if (base1 > top2 && dir1 > esq2 && base2 > top1 && dir2 > esq1) {
            colisao = true;
        }
        else {
            colisao = false;
        }
    }

    function desenhaRede() {
        let col;
        for (col = 0; col < canvas.height; col++) {
            ctx.fillText("|", canvas.width / 2, col);
        }
    }

    var bolinha = {
        vx: 2,
        vy: 2,
        x: canvas.width / 2,
        y: canvas.height / 2,
        raio: 10,
        cor: "white",
        atualiza: function () {
            this.x += this.vx;
            this.y += this.vy;

            // Rebater nas bordas superior e inferior
            if (this.y - this.raio < 0 || this.y + this.raio > canvas.height) {
                this.vy *= -1;
            }

            // Colisão com raquete da esquerda (pingpong[0])
            if (
                this.x - this.raio < pingpong[0].x + pingpong[0].l &&
                this.y > pingpong[0].y &&
                this.y < pingpong[0].y + pingpong[0].a
            ) {
                this.vx *= -1;
                this.x = pingpong[0].x + pingpong[0].l; // evita travamento
            }

            // Colisão com raquete da direita (obj2)
            if (
                this.x + this.raio > obj2.x &&
                this.y > obj2.y &&
                this.y < obj2.y + obj2.a
            ) {
                this.vx *= -1;
                this.x = obj2.x - this.raio; // evita travamento
            }
        },
        desenharObjeto: function () {
            this.atualiza();
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.raio, 0, 2 * Math.PI);
            ctx.fillStyle = this.cor;
            ctx.fill();
            ctx.closePath();
        }
    };

    function desenharTela() {
        apagarTela();
        //obj.atualiza();
        desenhaRede();
        pingpong[0].atualiza();

        obj2.atualiza();
        detectaColisao(pingpong[0], obj2);

        detectaLimite(pingpong[0]);
        detectaLimite(obj2);

        pingpong[0].desenharObjeto();
        obj2.desenharObjeto();
        bolinha.desenharObjeto();

        requestAnimationFrame(desenharTela);
    }
    function detectaLimite(obj) {
        if (obj.x < 0) {
            obj.x = 0;
            obj.vx = 0;
        }
        if (obj.y < 0) {
            //obj.y = 0;
            obj.vy = obj.vy * -1;
        }
        if (obj.x + obj.l > canvas.width) {
            obj.x = canvas.width - obj.l;
            obj.vx = 0;
        }
        if (obj.y + obj.a > canvas.height) {
            //obj.y = canvas.height - obj.a;
            obj.vy = obj.vy * -1;
        }
    }
    function apagarTela() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    function criaItempingpong() {
        return {
            "vx": 0,
            "vy": 0,
            "x": 18,
            "y": 50,
            "l": 8,
            "a": 45,
            "cor": "black",
            atualiza: function () {
                this.x += this.vx;
                this.y += this.vy;
            },
            desenharObjeto: function () {
                if (colisao) {
                    obj2.x = Math.random() * (canvas.width - obj2.l);
                    obj2.y = Math.random() * (canvas.height - obj2.a);

                }
                else {
                    ctx.fillStyle = this.cor;
                }
                ctx.fillRect(this.x, this.y, this.l, this.a);
            }
        };
    }
    pingpong.push(criaItempingpong());
    desenharTela();
    $(window).keydown(function (event) {

        if (event.which == 87) { // W - cima
            pingpong[0].vy = -5;
            pingpong[0].vx = 0;
        }
        if (event.which == 83) { // S - baixo
            pingpong[0].vy = 5;
            pingpong[0].vx = 0;
        }
        console.log(event.which);
        if (event.which == 38) { // seta cima
            obj2.vy = -5;
            obj2.vx = 0;
        }
        if (event.which == 40) { // seta baixo
            obj2.vy = 5;
            obj2.vx = 0;
        }
    });
    $(window).keyup(function (event) {

        console.log(event.which);
        if (event.which == 38) { // seta cima
            obj2.vy = 0;
            obj2.vx = 0;
        }
        if (event.which == 40) { // seta baixo
            obj2.vy = 0;
            obj2.vx = 0;
        }
    });
});
