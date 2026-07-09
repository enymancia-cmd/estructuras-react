import { useState } from "react";
import { Stack } from "../estructuras/Stack";
import type { HistoryEntry } from "../interfaces/HistoryEntry";
import HistoryList from "./HistoryList";

export default function Calculator() 
{

    const [display, setDisplay] = useState<string>("0");
    const [valorPrevio, setValorPrevio] = useState<number | null>(null);
    const [operador, setOperador] = useState<string | null>(null);
    const [waitingForNewValue, setWaitingForNewValue] = useState<boolean>(false);
    const [historial, setHistorial] = useState<Stack<HistoryEntry>>(new Stack<HistoryEntry>());

    const handleDigit = (digito: string) => 
    {

    if (waitingForNewValue) 
    {
        setDisplay(digito);
        setWaitingForNewValue(false);
    } else {

        if (display === "0") 
        {
            setDisplay(digito);
        } else {
            setDisplay(display + digito);
        }

        }

    };

    const handleDecimal = () => 
    {

    if (waitingForNewValue) 
    {
        setDisplay("0.");
        setWaitingForNewValue(false);
        return;
    }

    if (!display.includes(".")) 
    {
        setDisplay(display + ".");
    }

    };

    const handleClear = () => 
    {

    setDisplay("0");
    setValorPrevio(null);
    setOperador(null);
    setWaitingForNewValue(false);

    };

    const handleOperator = (op: string) => 
    {

    if (valorPrevio !== null && operador !== null && !waitingForNewValue) 
        {

        const valorActual = Number(display);

        let resultado = 0;

        switch (operador) 
        {

            case "+":
                resultado = valorPrevio + valorActual;
                break;

            case "-":
                resultado = valorPrevio - valorActual;
                break;

            case "×":
                resultado = valorPrevio * valorActual;
                break;

            case "÷":
                resultado = valorPrevio / valorActual;
                break;

        }

        setDisplay(String(resultado));
        setValorPrevio(resultado);

    } else {

        setValorPrevio(Number(display));

    }


    setOperador(op);
    setWaitingForNewValue(true);

    };

    const handleEquals = () => 
    {

    if (valorPrevio === null || operador === null) 
    {
        return;
    }

    const valorActual = Number(display);

    let resultado = 0;


    switch (operador) 
    {

        case "+":
            resultado = valorPrevio + valorActual;
            break;

        case "-":
            resultado = valorPrevio - valorActual;
            break;

        case "×":
            resultado = valorPrevio * valorActual;
            break;

        case "÷":
            if (valorActual === 0) 
            {
                setDisplay("Error");
                return;
            }

    resultado = valorPrevio / valorActual;
    break;

    }

    const nuevaOperacion: HistoryEntry = 
    {
    expression: `${valorPrevio} ${operador} ${display}`,
    result: resultado
    };

    historial.push(nuevaOperacion);

    setHistorial(historial);

    setDisplay(String(resultado));
    setValorPrevio(null);
    setOperador(null);
    setWaitingForNewValue(true);

    };

    const handleUndo = () => 
    {

    const nuevaPila = new Stack<HistoryEntry>();

    const operaciones = historial.getItems();

    operaciones.pop();

    operaciones.forEach((operacion) => {
        nuevaPila.push(operacion);
    });


    const ultimaOperacion = historial.peek();

    if (ultimaOperacion === undefined) {
        return;
    }


    setDisplay(String(ultimaOperacion.result));

    setHistorial(nuevaPila);

    };

    return (
    <div>
        <h2>Calculadora</h2>

        <input
            type="text"
            value={display}
            readOnly
        />

        <br /><br />

        <button onClick={() => handleDigit("7")}>7</button>
        <button onClick={() => handleDigit("8")}>8</button>
        <button onClick={() => handleDigit("9")}>9</button>
        <button onClick={() => handleOperator("÷")}>÷</button>

        <br />

        <button onClick={() => handleDigit("4")}>4</button>
        <button onClick={() => handleDigit("5")}>5</button>
        <button onClick={() => handleDigit("6")}>6</button>
        <button onClick={() => handleOperator("×")}>×</button>

        <br />

        <button onClick={() => handleDigit("1")}>1</button>
        <button onClick={() => handleDigit("2")}>2</button>
        <button onClick={() => handleDigit("3")}>3</button>
        <button onClick={() => handleOperator("-")}>-</button>

        <br />

        <button onClick={() => handleDigit("0")}>0</button>
        <button onClick={handleDecimal}>.</button>
        <button onClick={handleEquals}>=</button>
        <button onClick={() => handleOperator("+")}>+</button>

        <br />

        <button onClick={handleClear}>C</button>
        <button onClick={handleUndo}>Deshacer</button>

        <HistoryList historial={historial.getItems()} />

    </div>
    );
    }