import { ejercicio5 } from "../support/POM/ejercicio.5.page";

const texto = 'ORG 1000h\ntexto DB ?\nORG 2000h\nMOV AL, 1\nMOV BX, OFFSET texto\nR:INT 6\nCMP BYTE PTR [BX], 0Ah\nJZ F\nCMP BYTE PTR [BX], 8h\nJZ N\nINT 7\nN: JMP R\nF: HLT\nEND'
const texto2 = 'ORG 1000h\ntexto DB "vonsim"\nORG 2000h\nMOV AL, 1\nMOV BX, OFFSET texto\nR:INT 6\nCMP BYTE PTR [BX], 0Ah\nJZ F\nCMP BYTE PTR [BX], 8h\nJZ N\nINT 7\nN: JMP R\nF: HLT\nEND'

describe("Challege 5", () => {
    beforeEach(() => {
      cy.visit('/');
      ejercicio5.LimpiarED('{selectall}{backspace}')
      ejercicio5.TExtoco(texto)
    });
  
    it("Challenge 05 | TC 1 | Imprimir en pantalla leyendo en 0 ", () => {
      
      ejercicio5.ENTERal();
      ejercicio5.ENTERco();
      ejercicio5.ENTERte();
      ejercicio5.ENTERco();
      ejercicio5.ENTERmemoria(1000);
      ejercicio5.ENTERiniciar();
      ejercicio5.ENTERcompleto();
        //Teclado/Pantalla
        cy.wait(12000)  
      ejercicio5.TECLADOenter();
    });

    it("Challenge 05 | TC 2 | Imprimir en pantalla Caracteres Alfabeticos ", () => {
      
        ejercicio5.ENTERal();
        ejercicio5.ENTERco();
        ejercicio5.ENTERte();
        ejercicio5.ENTERco();
        ejercicio5.ENTERmemoria(1000);
        ejercicio5.ENTERiniciar();
        ejercicio5.ENTERcompleto();
          //Teclado/Pantalla
        cy.wait(20000)
        ejercicio5.TECLADOk();
        cy.wait(20000)
        ejercicio5.TECLADOe();
        cy.wait(20000)
        ejercicio5.TECLADOn();
        cy.wait(20000)
        ejercicio5.TECLADOd();
        cy.wait(20000)
        ejercicio5.TECLADOe();
        cy.wait(20000)
        ejercicio5.TECLADOl();
        cy.wait(20000)
        ejercicio5.TECLADOl();
        cy.wait(20000)
        ejercicio5.TECLADOenter();
        cy.wait(10000)
        ejercicio5.VERpantalla();
      });

      it("Challenge 05 | TC 3 | Imprimir en pantalla Caracteres Numericos ", () => {
      
        ejercicio5.ENTERal();
        ejercicio5.ENTERco();
        ejercicio5.ENTERte();
        ejercicio5.ENTERco();
        ejercicio5.ENTERmemoria(1000);
        ejercicio5.ENTERiniciar();
        ejercicio5.ENTERcompleto();
          //Teclado/Pantalla
        cy.wait(20000)
        ejercicio5.TECLADO1();
        cy.wait(20000)
        ejercicio5.TECLADO2();
        cy.wait(20000)
        ejercicio5.TECLADO3();
        cy.wait(20000)
        ejercicio5.TECLADO4();
        cy.wait(20000)
        ejercicio5.TECLADO5();
        cy.wait(20000)
        ejercicio5.TECLADOenter();
        cy.wait(10000)
        ejercicio5.VERpantalla1();
      });

      it("Challenge 05 | TC 4 | Imprimir en pantalla Caracteres Alfanumericos ", () => {
      
        ejercicio5.ENTERal();
        ejercicio5.ENTERco();
        ejercicio5.ENTERte();
        ejercicio5.ENTERco();
        ejercicio5.ENTERmemoria(1000);
        ejercicio5.ENTERiniciar();
        ejercicio5.ENTERcompleto();
          //Teclado/Pantalla
        cy.wait(20000)
        ejercicio5.TECLADO1();
        cy.wait(20000)
        ejercicio5.TECLADOk();
        cy.wait(20000)
        ejercicio5.TECLADOe();
        cy.wait(20000)
        ejercicio5.TECLADO4();
        cy.wait(20000)
        ejercicio5.TECLADOn();
        cy.wait(20000)
        ejercicio5.TECLADOd();
        cy.wait(20000)
        ejercicio5.TECLADOenter();
        cy.wait(10000)
        ejercicio5.VERpantalla2()
      });

      it("Challenge 05 | TC 5 | Imprimir en pantalla Caracteres especiales ", () => {
      
        ejercicio5.ENTERal();
        ejercicio5.ENTERco();
        ejercicio5.ENTERte();
        ejercicio5.ENTERco();
        ejercicio5.ENTERmemoria(1000);
        ejercicio5.ENTERiniciar();
        ejercicio5.ENTERcompleto();
          //Teclado/Pantalla
        cy.wait(20000)
        ejercicio5.BUTTONshit();
        ejercicio5.BUTTONe1();
        cy.wait(20000)
        ejercicio5.BUTTONshit();
        ejercicio5.BUTTONe2();
        cy.wait(20000)
        ejercicio5.BUTTONshit();
        ejercicio5.BUTTONe3();
        cy.wait(20000)
        ejercicio5.BUTTONshit();
        ejercicio5.BUTTONe4();
        cy.wait(20000)
        ejercicio5.TECLADOenter();
        cy.wait(10000)
        ejercicio5.VERpantalla3()
      });
    
      it.only("Challenge 05 | TC 6 | Ingresar Variable en Texto para imprimir en un solo paso modificando el AL ", () => {
  
        cy.visit('/');
        ejercicio5.LimpiarED1('{selectall}{backspace}')
        ejercicio5.TExtoco(texto2)
        ejercicio5.ENTERal();
        ejercicio5.ENTERco();
        ejercicio5.ENTERte();
        ejercicio5.ENTERco();
        ejercicio5.ENTERmemoria(1000);
        ejercicio5.ENTERiniciar();
        ejercicio5.ENTERcompleto();
          //Teclado/Pantalla
        cy.wait(20000)
        ejercicio5.TECLADOenter();
        cy.wait(10000)
        ejercicio5.VERpantalla4();
      });

  });