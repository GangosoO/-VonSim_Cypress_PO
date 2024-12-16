import { ejercicio4 } from "../support/POM/ejercicio.4.page";

const texto = 'ORG 1000h\ntexto DB ?\nORG 2000h\nMOV AL, 1\nMOV BX, OFFSET texto\nR:INT 6\nCMP BYTE PTR [BX], 0Ah\nJZ F\nCMP BYTE PTR [BX], 41h\nJS N\nCMP BYTE PTR [BX], 5Bh\nJNS N\nCMP BYTE PTR [BX], 61h\nJNS N\nCMP BYTE PTR [BX], 7Bh\nJNS N\nINT 7\nN: JMP R\nF: HLT\nEND'
const texto2 = 'ORG 1000h\ntexto DB "AZaz"\nORG 2000h\nMOV AL, 1\nMOV BX, OFFSET texto\nR:INT 6\nCMP BYTE PTR [BX], 0Ah\nJZ F\nCMP BYTE PTR [BX], 41h\nJS N\nCMP BYTE PTR [BX], 5Bh\nJNS N\nCMP BYTE PTR [BX], 61h\nJNS N\nCMP BYTE PTR [BX], 7Bh\nJNS N\nINT 7\nN: JMP R\nF: HLT\nEND'

describe("Challege 4", () => {
    beforeEach(() => {
      cy.visit('/');
      ejercicio4.LimpiarED('{selectall}{backspace}')
      ejercicio4.TExtoco(texto)
    });
  
    it("Challenge 04 | TC 1 | Imprimir en pantalla leyendo en 0 ", () => {
      
      ejercicio4.ENTERal();
      ejercicio4.ENTERco();
      ejercicio4.ENTERte();
      ejercicio4.ENTERco();
      ejercicio4.ENTERmemoria(1000);
      ejercicio4.ENTERiniciar();
      ejercicio4.ENTERcompleto();
        //Teclado/Pantalla
        cy.wait(12000)  
      ejercicio4.TECLADOenter();
    });
  
    it("Challenge 04 | TC 2 | Imprimir en pantalla Caracteres Alfabeticos + Caracteres pedidos por la APP ", () => {
      
      ejercicio4.ENTERal();
      ejercicio4.ENTERco();
      ejercicio4.ENTERte();
      ejercicio4.ENTERco();
      ejercicio4.ENTERmemoria(1000);
      ejercicio4.ENTERiniciar();
      ejercicio4.ENTERcompleto();
        //Teclado/Pantalla
      cy.wait(30000)
      ejercicio4.TECLADOk();
      cy.wait(30000)
      ejercicio4.BUTTONshit();
      ejercicio4.TECLADOA();
      cy.wait(30000)
      ejercicio4.TECLADOe();
      cy.wait(30000)
      ejercicio4.BUTTONshit()
      ejercicio4.TECLADOZ()
      cy.wait(30000)
      ejercicio4.TECLADOn();
      cy.wait(30000)
      ejercicio4.TECLADOa()
      cy.wait(30000)
      ejercicio4.TECLADOd();
      cy.wait(30000)
      ejercicio4.TECLADOz()
      cy.wait(30000)
      ejercicio4.TECLADOenter();
      cy.wait(30000)
      ejercicio4.VERpantalla();
    });

    it("Challenge 04 | TC 3 | Imprimir en pantalla Caracteres Alfabeticos + Caracteres pedidos por la APP todo en mayuscula ", () => {
      
        ejercicio4.ENTERal();
        ejercicio4.ENTERco();
        ejercicio4.ENTERte();
        ejercicio4.ENTERco();
        ejercicio4.ENTERmemoria(1000);
        ejercicio4.ENTERiniciar();
        ejercicio4.ENTERcompleto();
          //Teclado/Pantalla
        cy.wait(15000)
        ejercicio4.TECLADOk();
        cy.wait(30000)
        ejercicio4.BUTTONshit();
        ejercicio4.TECLADOA();
        cy.wait(30000)
        ejercicio4.TECLADOe();
        cy.wait(30000)
        ejercicio4.BUTTONshit()
        ejercicio4.TECLADOZ()
        cy.wait(30000)
        ejercicio4.TECLADOn();
        cy.wait(30000)  
        ejercicio4.BUTTONshit()
        ejercicio4.TECLADOa()
        cy.wait(30000)
        ejercicio4.TECLADOd();
        cy.wait(30000)
        ejercicio4.BUTTONshit()
        ejercicio4.TECLADOz()
        cy.wait(30000)
        ejercicio4.TECLADOenter();
        cy.wait(20000)
        ejercicio4.VERpantalla5();
      });

      it.only("Challenge 04 | TC 4 | Ingresar Variable en Texto para imprimir en un solo paso modificando el AL ", () => {
  
        cy.visit('/');
        ejercicio4.LimpiarED1('{selectall}{backspace}')
        ejercicio4.TExtoco(texto2)
        ejercicio4.ENTERal();
        ejercicio4.ENTERco();
        ejercicio4.ENTERte();
        ejercicio4.ENTERco();
        ejercicio4.ENTERmemoria(1000);
        ejercicio4.ENTERiniciar();
        ejercicio4.ENTERcompleto();
          //Teclado/Pantalla
        cy.wait(15000)
        ejercicio4.TECLADOenter();
        cy.wait(1000)
      });

  });