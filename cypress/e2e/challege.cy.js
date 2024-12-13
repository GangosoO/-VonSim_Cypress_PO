const { ejercicio1 } = require("../support/POM/ejercicio.1.page");

const texto = 'ORG 1000h\ntexto DB ?\nORG 2000h\nMOV AL, 0\nMOV BX, OFFSET texto\nR:INT 6\nCMP BYTE PTR [BX], 0Ah\nJZ F\nINC AL\nINC BX\nJMP R\nF: MOV BX, OFFSET texto\nINT 7\nHLT\nEND';
const texto1 = 'ORG 1000h\ntexto DB "Vvonsim"\nORG 2000h\nMOV AL, 7\nMOV BX, OFFSET texto\nR:INT 6\nCMP BYTE PTR [BX], 0Ah\nJZ F\nINC AL\nINC BX\nJMP R\nF: MOV BX, OFFSET texto\nINT 7\nHLT\nEND';

describe("Challege 1", () => {
  beforeEach(() => {
    cy.visit('/');
    ejercicio1.LimpiarED('{selectall}{backspace}')
    ejercicio1.TExtoco(texto)
  });

  it("Challenge 01 | TC 1 | Imprimir en pantalla Caracteres Alfabeticos ", () => {
    
    ejercicio1.ENTERal();
    ejercicio1.ENTERco();
    ejercicio1.ENTERte();
    ejercicio1.ENTERco();
    ejercicio1.ENTERmemoria(1000);
    ejercicio1.ENTERiniciar();
    ejercicio1.ENTERcompleto();
      //Teclado/Pantalla
    cy.wait(15000)
    ejercicio1.TECLADOk();
    cy.wait(15000)
    ejercicio1.TECLADOe();
    cy.wait(15000)
    ejercicio1.TECLADOn();
    cy.wait(15000)
    ejercicio1.TECLADOd();
    cy.wait(15000)
    ejercicio1.TECLADOe();
    cy.wait(15000)
    ejercicio1.TECLADOl();
    cy.wait(15000)
    ejercicio1.TECLADOl();
    cy.wait(15000)
    ejercicio1.TECLADOenter();
    cy.wait(20000)
    ejercicio1.VERpantalla()
  });

  it("Challenge 01 | TC 2 | Imprimir en pantalla Caracteres Numericos ", () => {
    
    ejercicio1.ENTERal();
    ejercicio1.ENTERco();
    ejercicio1.ENTERte();
    ejercicio1.ENTERco();
    ejercicio1.ENTERmemoria(1000);
    ejercicio1.ENTERiniciar();
    ejercicio1.ENTERcompleto();
      //Teclado/Pantalla
    cy.wait(15000)
    ejercicio1.TECLADO1();
    cy.wait(15000)
    ejercicio1.TECLADO2();
    cy.wait(15000)
    ejercicio1.TECLADO3();
    cy.wait(15000)
    ejercicio1.TECLADO4();
    cy.wait(15000)
    ejercicio1.TECLADO5();
    cy.wait(15000)
    ejercicio1.TECLADOenter();
    cy.wait(20000)
    ejercicio1.VERpantalla1()
  });

  it("Challenge 01 | TC 3 | Imprimir en pantalla Caracteres Alfanumericos ", () => {
    
    ejercicio1.ENTERal();
    ejercicio1.ENTERco();
    ejercicio1.ENTERte();
    ejercicio1.ENTERco();
    ejercicio1.ENTERmemoria(1000);
    ejercicio1.ENTERiniciar();
    ejercicio1.ENTERcompleto();
      //Teclado/Pantalla
    cy.wait(15000)
    ejercicio1.TECLADO1();
    cy.wait(15000)
    ejercicio1.TECLADOk();
    cy.wait(15000)
    ejercicio1.TECLADOe();
    cy.wait(15000)
    ejercicio1.TECLADO4();
    cy.wait(15000)
    ejercicio1.TECLADOn();
    cy.wait(15000)
    ejercicio1.TECLADOd();
    cy.wait(15000)
    ejercicio1.TECLADOenter();
    cy.wait(20000)
    ejercicio1.VERpantalla2()
  });

  it("Challenge 01 | TC 4 | Imprimir en pantalla Caracteres especiales ", () => {
    
    ejercicio1.ENTERal();
    ejercicio1.ENTERco();
    ejercicio1.ENTERte();
    ejercicio1.ENTERco();
    ejercicio1.ENTERmemoria(1000);
    ejercicio1.ENTERiniciar();
    ejercicio1.ENTERcompleto();
      //Teclado/Pantalla
    cy.wait(15000)
    ejercicio1.BUTTONshit();
    ejercicio1.BUTTONe1();
    cy.wait(15000)
    ejercicio1.BUTTONshit();
    ejercicio1.BUTTONe2();
    cy.wait(15000)
    ejercicio1.BUTTONshit();
    ejercicio1.BUTTONe3();
    cy.wait(15000)
    ejercicio1.BUTTONshit();
    ejercicio1.BUTTONe4();
    cy.wait(15000)
    ejercicio1.TECLADOenter();
    cy.wait(20000)
    ejercicio1.VERpantalla3()
  });

  it.only("Challenge 01 | TC 5 | Ingresar Variable en Texto para imprimir en un solo paso modificando el AL ", () => {

    cy.visit('/');
    ejercicio1.LimpiarED1('{selectall}{backspace}')
    ejercicio1.TExtoco(texto1)
    ejercicio1.ENTERal();
    ejercicio1.ENTERco();
    ejercicio1.ENTERte();
    ejercicio1.ENTERco();
    ejercicio1.ENTERmemoria(1000);
    ejercicio1.ENTERiniciar();
    ejercicio1.ENTERcompleto();
      //Teclado/Pantalla
    cy.wait(15000)
    ejercicio1.TECLADOenter();
    cy.wait(20000)
    ejercicio1.VERpantalla4()
  });
});
