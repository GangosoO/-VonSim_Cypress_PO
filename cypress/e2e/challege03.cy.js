import { ejercicio3 } from "../support/POM/ejercicio.3.page";

ejercicio3

const texto = 'ORG 1000h\ntexto DB ?\nORG 2000h\nMOV AL, 0\nMOV BX, OFFSET texto\nR:INT 6\nCMP BYTE PTR [BX], 0Ah\nJZ F\nINC AL\nJC O\nINC BX\nJMP R\nF: MOV BX, OFFSET texto\nINT 7\nO: MOV AL, 255\nJMP F\nHLT\nEND'
const texto2 = 'ORG 1000h\ntexto DB "Vvonsim"\nORG 2000h\nMOV AL, 0\nMOV BX, OFFSET texto\nR:INT 6\nCMP BYTE PTR [BX], 0Ah\nJZ F\nINC AL\nJC O\nINC BX\nJMP R\nF: MOV BX, OFFSET texto\nINT 7\nO: MOV AL, 255\nJMP F\nHLT\nEND'

describe("Challege 3", () => {
    beforeEach(() => {
      cy.visit('/');
      ejercicio3.LimpiarED('{selectall}{backspace}')
      ejercicio3.TExtoco(texto)
    });
  
    it("Challenge 03 | TC 1 | Imprimir en pantalla leyendo en 0 ", () => {
      
      ejercicio3.ENTERal();
      ejercicio3.ENTERco();
      ejercicio3.ENTERte();
      ejercicio3.ENTERco();
      ejercicio3.ENTERmemoria(1000);
      ejercicio3.ENTERiniciar();
      ejercicio3.ENTERcompleto();
        //Teclado/Pantalla
        cy.wait(12000)  
      ejercicio3.TECLADOenter();
      cy.wait(200000)
      cy.contains('Detener').should('be.visible').click() // Detener Ejecucion
    });
  
    it("Challenge 03 | TC 2 | Imprimir en pantalla Caracteres Alfabeticos ", () => {
      
      ejercicio3.ENTERal();
      ejercicio3.ENTERco();
      ejercicio3.ENTERte();
      ejercicio3.ENTERco();
      ejercicio3.ENTERmemoria(1000);
      ejercicio3.ENTERiniciar();
      ejercicio3.ENTERcompleto();
        //Teclado/Pantalla
      cy.wait(15000)
      ejercicio3.TECLADOk();
      cy.wait(15000)
      ejercicio3.TECLADOe();
      cy.wait(15000)
      ejercicio3.TECLADOn();
      cy.wait(15000)
      ejercicio3.TECLADOd();
      cy.wait(15000)
      ejercicio3.TECLADOe();
      cy.wait(15000)
      ejercicio3.TECLADOl();
      cy.wait(15000)
      ejercicio3.TECLADOl();
      cy.wait(15000)
      ejercicio3.TECLADOenter();
      cy.wait(200000)
      cy.contains('Detener').should('be.visible').click() // Detener Ejecucion
    });
  
    it("Challenge 03 | TC 3 | Imprimir en pantalla Caracteres Numericos ", () => {
      
      ejercicio3.ENTERal();
      ejercicio3.ENTERco();
      ejercicio3.ENTERte();
      ejercicio3.ENTERco();
      ejercicio3.ENTERmemoria(1000);
      ejercicio3.ENTERiniciar();
      ejercicio3.ENTERcompleto();
        //Teclado/Pantalla
      cy.wait(15000)
      ejercicio3.TECLADO1();
      cy.wait(15000)
      ejercicio3.TECLADO2();
      cy.wait(15000)
      ejercicio3.TECLADO3();
      cy.wait(15000)
      ejercicio3.TECLADO4();
      cy.wait(15000)
      ejercicio3.TECLADO5();
      cy.wait(15000)
      ejercicio3.TECLADOenter();
      cy.wait(200000)
      cy.contains('Detener').should('be.visible').click() // Detener Ejecucion
    });
  
    it("Challenge 03 | TC 4 | Imprimir en pantalla Caracteres Alfanumericos ", () => {
      
      ejercicio3.ENTERal();
      ejercicio3.ENTERco();
      ejercicio3.ENTERte();
      ejercicio3.ENTERco();
      ejercicio3.ENTERmemoria(1000);
      ejercicio3.ENTERiniciar();
      ejercicio3.ENTERcompleto();
        //Teclado/Pantalla
      cy.wait(15000)
      ejercicio3.TECLADO1();
      cy.wait(15000)
      ejercicio3.TECLADOk();
      cy.wait(15000)
      ejercicio3.TECLADOe();
      cy.wait(15000)
      ejercicio3.TECLADO4();
      cy.wait(15000)
      ejercicio3.TECLADOn();
      cy.wait(15000)
      ejercicio3.TECLADOd();
      cy.wait(15000)
      ejercicio3.TECLADOenter();
      cy.wait(200000)
      cy.contains('Detener').should('be.visible').click() // Detener Ejecucion
    });
  
    it("Challenge 03 | TC 5 | Imprimir en pantalla Caracteres especiales ", () => {
      
      ejercicio3.ENTERal();
      ejercicio3.ENTERco();
      ejercicio3.ENTERte();
      ejercicio3.ENTERco();
      ejercicio3.ENTERmemoria(1000);
      ejercicio3.ENTERiniciar();
      ejercicio3.ENTERcompleto();
        //Teclado/Pantalla
      cy.wait(15000)
      ejercicio3.BUTTONshit();
      ejercicio3.BUTTONe1();
      cy.wait(15000)
      ejercicio3.BUTTONshit();
      ejercicio3.BUTTONe2();
      cy.wait(15000)
      ejercicio3.BUTTONshit();
      ejercicio3.BUTTONe3();
      cy.wait(15000)
      ejercicio3.BUTTONshit();
      ejercicio3.BUTTONe4();
      cy.wait(15000)
      ejercicio3.TECLADOenter();
      cy.wait(200000)
      cy.contains('Detener').should('be.visible').click() // Detener Ejecucion
    });
  
    it("Challenge 03 | TC 6 | Ingresar Variable en Texto para imprimir en un solo paso modificando el AL ", () => {
  
      cy.visit('/');
      ejercicio3.LimpiarED1('{selectall}{backspace}')
      ejercicio3.TExtoco(texto2)
      ejercicio3.ENTERal();
      ejercicio3.ENTERco();
      ejercicio3.ENTERte();
      ejercicio3.ENTERco();
      ejercicio3.ENTERmemoria(1000);
      ejercicio3.ENTERiniciar();
      ejercicio3.ENTERcompleto();
        //Teclado/Pantalla
      cy.wait(15000)
      ejercicio3.TECLADOenter();
      cy.wait(200000)
      cy.contains('Detener').should('be.visible').click() // Detener Ejecucion
    });
  });