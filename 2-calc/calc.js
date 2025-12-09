        document.addEventListener('DOMContentLoaded', function() {
            const pantalla = document.getElementById('pantalla');
            const botones = document.querySelectorAll('button');
            let expresion = '0';
            let parentesisAbiertos = 0;
            let ultimoCaracter = '';
            
            function actualizarPantalla() {
                pantalla.textContent = expresion || '0';
            }
            
            function validarParentesis() {
                parentesisAbiertos = 0;
                for (let char of expresion) {
                    if (char === '(') parentesisAbiertos++;
                    if (char === ')') parentesisAbiertos--;
                    if (parentesisAbiertos < 0) return false;
                }
                return parentesisAbiertos === 0;
            }
            
            function evaluarExpresion() {
                try {
                    if (!validarParentesis()) {
                        throw new Error('Paréntesis desbalanceados');
                    }
                    
                    let exprEval = expresion
                        .replace(/×/g, '*')
                        .replace(/÷/g, '/');
                    
                    let resultado = Function('"use strict"; return (' + exprEval + ')')();
                    
                    if (isNaN(resultado) || !isFinite(resultado)) {
                        throw new Error('Resultado no válido');
                    }
                    
                    resultado = Math.round(resultado * 10000000000) / 10000000000;
                    
                    return resultado.toString();
                } catch (error) {
                    return 'Error';
                }
            }
            
            function manejarParentesis() {
                const ultimoCaracter = expresion[expresion.length - 1];
                
                if (parentesisAbiertos === 0 || 
                    ['+', '-', '*', '/', '('].includes(ultimoCaracter)) {
                    expresion += '(';
                    parentesisAbiertos++;
                } else {
                    expresion += ')';
                    parentesisAbiertos--;
                }
            }
            
            function manejarNumero(numero) {
                if (expresion === '0' || expresion === 'Error') {
                    expresion = numero;
                } else {
                    expresion += numero;
                }
            }
            
            function manejarOperador(operador) {
                const ultimoCaracter = expresion[expresion.length - 1];
                
                if (['+', '-', '*', '/'].includes(ultimoCaracter)) {
                    expresion = expresion.slice(0, -1) + operador;
                } else {
                    expresion += operador;
                }
            }
            
            botones.forEach(boton => {
                boton.addEventListener('click', function() {
                    const valor = this.textContent;
                    
                    switch(valor) {
                        case 'C':
                            expresion = '0';
                            parentesisAbiertos = 0;
                            break;
                            
                        case '( )':
                            manejarParentesis();
                            break;
                            
                        case '=':
                            expresion = evaluarExpresion();
                            parentesisAbiertos = 0;
                            break;
                            
                        case '+':
                        case '-':
                        case '*':
                        case '/':
                            manejarOperador(valor);
                            break;
                            
                        case '.':
                            const partes = expresion.split(/[\+\-\*\/\(\)]/);
                            const ultimaParte = partes[partes.length - 1];
                            
                            if (!ultimaParte.includes('.')) {
                                expresion += '.';
                            }
                            break;
                            
                        default:
                            manejarNumero(valor);
                            break;
                    }
                    
                    actualizarPantalla();
                });
            });
            
            document.addEventListener('keydown', function(event) {
                const tecla = event.key;
                
                if (tecla >= '0' && tecla <= '9') {
                    manejarNumero(tecla);
                } else if (tecla === '+' || tecla === '-' || tecla === '*' || tecla === '/') {
                    manejarOperador(tecla);
                } else if (tecla === '(' || tecla === ')') {
                    expresion += tecla;
                    if (tecla === '(') parentesisAbiertos++;
                    if (tecla === ')') parentesisAbiertos--;
                } else if (tecla === '.' || tecla === ',') {
                    const partes = expresion.split(/[\+\-\*\/\(\)]/);
                    const ultimaParte = partes[partes.length - 1];
                    
                    if (!ultimaParte.includes('.')) {
                        expresion += '.';
                    }
                } else if (tecla === 'Enter' || tecla === '=') {
                    expresion = evaluarExpresion();
                    parentesisAbiertos = 0;
                } else if (tecla === 'Escape' || tecla === 'Delete') {
                    expresion = '0';
                    parentesisAbiertos = 0;
                } else if (tecla === 'Backspace') {
                    if (expresion.length > 1) {
                        const ultimoCaracter = expresion[expresion.length - 1];
                        if (ultimoCaracter === '(') parentesisAbiertos--;
                        if (ultimoCaracter === ')') parentesisAbiertos++;
                        expresion = expresion.slice(0, -1);
                    } else {
                        expresion = '0';
                    }
                }
                
                actualizarPantalla();
                event.preventDefault();
            });
        });
