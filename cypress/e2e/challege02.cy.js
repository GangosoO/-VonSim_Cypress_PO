import { ejercicio2 } from "../support/POM/ejercicio.2.page";

const texto = 'ORG 1000h\ntexto DB ?\nORG 2000h\nMOV AL, 1\nMOV BX, OFFSET texto\nR:INT 6\nCMP BYTE PTR [BX], 0Ah\nJZ F\nINT 7\nJMP R\nF: HLT\nEND'; 
const texto2 = 'ORG 1000h\ntexto DB "Vvonsim"\nORG 2000h\nMOV AL, 8\nMOV BX, OFFSET texto\nR:INT 6\nCMP BYTE PTR [BX], 0Ah\nJZ F\nINT 7\nJMP R\nF: HLT\nEND'; 

describe("Challege 2", () => {
  beforeEach(() => {
    cy.visit('/');
    ejercicio2.LimpiarED('{selectall}{backspace}')
    ejercicio2.TExtoco(texto)
  });

  it("Challenge 02 | TC 1 | Imprimir en pantalla leyendo en 0 ", () => {
    
    ejercicio2.ENTERal();
    ejercicio2.ENTERco();
    ejercicio2.ENTERte();
    ejercicio2.ENTERco();
    ejercicio2.ENTERmemoria(1000);
    ejercicio2.ENTERiniciar();
    ejercicio2.ENTERcompleto();
      //Teclado/Pantalla
      cy.wait(12000)  
    ejercicio2.TECLADOenter();
    cy.wait(12000)
  });

  it("Challenge 02 | TC 2 | Imprimir en pantalla Caracteres Alfabeticos ", () => {
    
    ejercicio2.ENTERal();
    ejercicio2.ENTERco();
    ejercicio2.ENTERte();
    ejercicio2.ENTERco();
    ejercicio2.ENTERmemoria(1000);
    ejercicio2.ENTERiniciar();
    ejercicio2.ENTERcompleto();
      //Teclado/Pantalla
    cy.wait(15000)
    ejercicio2.TECLADOk();
    cy.wait(15000)
    ejercicio2.TECLADOe();
    cy.wait(15000)
    ejercicio2.TECLADOn();
    cy.wait(15000)
    ejercicio2.TECLADOd();
    cy.wait(15000)
    ejercicio2.TECLADOe();
    cy.wait(15000)
    ejercicio2.TECLADOl();
    cy.wait(15000)
    ejercicio2.TECLADOl();
    cy.wait(15000)
    ejercicio2.TECLADOenter();
    cy.wait(20000)
    ejercicio2.VERpantalla()
  });

  it("Challenge 02 | TC 3 | Imprimir en pantalla Caracteres Numericos ", () => {
    
    ejercicio2.ENTERal();
    ejercicio2.ENTERco();
    ejercicio2.ENTERte();
    ejercicio2.ENTERco();
    ejercicio2.ENTERmemoria(1000);
    ejercicio2.ENTERiniciar();
    ejercicio2.ENTERcompleto();
      //Teclado/Pantalla
    cy.wait(15000)
    ejercicio2.TECLADO1();
    cy.wait(15000)
    ejercicio2.TECLADO2();
    cy.wait(15000)
    ejercicio2.TECLADO3();
    cy.wait(15000)
    ejercicio2.TECLADO4();
    cy.wait(15000)
    ejercicio2.TECLADO5();
    cy.wait(15000)
    ejercicio2.TECLADOenter();
    cy.wait(20000)
    ejercicio2.VERpantalla1()
  });

  it("Challenge 02 | TC 4 | Imprimir en pantalla Caracteres Alfanumericos ", () => {
    
    ejercicio2.ENTERal();
    ejercicio2.ENTERco();
    ejercicio2.ENTERte();
    ejercicio2.ENTERco();
    ejercicio2.ENTERmemoria(1000);
    ejercicio2.ENTERiniciar();
    ejercicio2.ENTERcompleto();
      //Teclado/Pantalla
    cy.wait(15000)
    ejercicio2.TECLADO1();
    cy.wait(15000)
    ejercicio2.TECLADOk();
    cy.wait(15000)
    ejercicio2.TECLADOe();
    cy.wait(15000)
    ejercicio2.TECLADO4();
    cy.wait(15000)
    ejercicio2.TECLADOn();
    cy.wait(15000)
    ejercicio2.TECLADOd();
    cy.wait(15000)
    ejercicio2.TECLADOenter();
    cy.wait(20000)
    ejercicio2.VERpantalla2()
  });

  it("Challenge 02 | TC 5 | Imprimir en pantalla Caracteres especiales ", () => {
    
    ejercicio2.ENTERal();
    ejercicio2.ENTERco();
    ejercicio2.ENTERte();
    ejercicio2.ENTERco();
    ejercicio2.ENTERmemoria(1000);
    ejercicio2.ENTERiniciar();
    ejercicio2.ENTERcompleto();
      //Teclado/Pantalla
    cy.wait(15000)
    ejercicio2.BUTTONshit();
    ejercicio2.BUTTONe1();
    cy.wait(15000)
    ejercicio2.BUTTONshit();
    ejercicio2.BUTTONe2();
    cy.wait(15000)
    ejercicio2.BUTTONshit();
    ejercicio2.BUTTONe3();
    cy.wait(15000)
    ejercicio2.BUTTONshit();
    ejercicio2.BUTTONe4();
    cy.wait(15000)
    ejercicio2.TECLADOenter();
    cy.wait(20000)
    ejercicio2.VERpantalla3()
  });

  it("Challenge 02 | TC 6 | Ingresar Variable en Texto para imprimir en un solo paso modificando el AL ", () => {

    cy.visit('/');
    ejercicio2.LimpiarED1('{selectall}{backspace}')
    ejercicio2.TExtoco(texto2)
    ejercicio2.ENTERal();
    ejercicio2.ENTERco();
    ejercicio2.ENTERte();
    ejercicio2.ENTERco();
    ejercicio2.ENTERmemoria(1000);
    ejercicio2.ENTERiniciar();
    ejercicio2.ENTERcompleto();
      //Teclado/Pantalla
    cy.wait(15000)
    ejercicio2.TECLADOenter();
    cy.wait(20000)
    ejercicio2.VERpantalla4()
  });
});

