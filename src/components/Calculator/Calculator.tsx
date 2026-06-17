import React, { useState, useEffect } from 'react';
import Display from './Display/Display';
import ButtonPad from './ButtonPad/ButtonPad';
import styles from './Calculator.module.css';

type Operator = '+' | '-' | '*' | '/';

const Calculator: React.FC = () => {
  const [display, setDisplay] = useState<string>('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [currentOperator, setCurrentOperator] = useState<Operator | null>(null);
  const [isNewNumber, setIsNewNumber] = useState<boolean>(true);

  const MAX_DIGITS = 12;

  // Validación requerida por el PDF: Límite de 12 dígitos
  useEffect(() => {
    if (display.length > MAX_DIGITS && !isNewNumber) {
      setDisplay(display.slice(0, MAX_DIGITS));
    }
  }, [display, isNewNumber]);

  const handleNumber = (num: string): void => {
    if (isNewNumber) {
      setDisplay(num === '.' ? '0.' : num);
      setIsNewNumber(false);
    } else {
      if (num === '.' && display.includes('.')) return; // Evita poner doble punto decimal
      setDisplay(display + num);
    }
  };

  const handleOperator = (operator: Operator): void => {
    const currentValue = parseFloat(display);
    if (previousValue === null) {
      setPreviousValue(currentValue);
    } else if (currentOperator) {
      const result = calculate(previousValue, currentValue, currentOperator);
      setDisplay(result.toString());
      setPreviousValue(result);
    }
    setCurrentOperator(operator);
    setIsNewNumber(true);
  };

  const calculate = (prev: number, current: number, operator: Operator): number => {
    switch (operator) {
      case '+': return prev + current;
      case '-': return prev - current;
      case '*': return prev * current;
      case '/':
        // Validación requerida por el PDF: No dividir entre cero
        if (current === 0) {
          alert('Error: No se puede dividir entre cero');
          return prev;
        }
        return prev / current;
      default: return current;
    }
  };

  const handleEquals = (): void => {
    if (previousValue !== null && currentOperator) {
      const currentValue = parseFloat(display);
      const result = calculate(previousValue, currentValue, currentOperator);
      
      // Redondeo de decimales según pide el FAQ de la guía
      const roundedResult = Math.round(result * 100) / 100;
      
      setDisplay(roundedResult.toString());
      setPreviousValue(null);
      setCurrentOperator(null);
      setIsNewNumber(true);
    }
  };

  // Botón C: Limpia absolutamente todo el estado de la app
  const handleClear = (): void => {
    setDisplay('0');
    setPreviousValue(null);
    setCurrentOperator(null);
    setIsNewNumber(true);
  };

  // Operación extra: Porcentaje (%)
  const handlePercentage = (): void => {
    const value = parseFloat(display) / 100;
    setDisplay(value.toString());
    setIsNewNumber(true);
  };

  return (
    <div className={styles.container}>
      <div className={styles.calculatorWrapper}>
        <h1 className={styles.title}>Calculadora</h1>
        <Display value={display} />
        <ButtonPad
          onNumber={handleNumber}
          onOperator={handleOperator}
          onEquals={handleEquals}
          onClear={handleClear}
          onPercentage={handlePercentage}
        />
      </div>
    </div>
  );
};

export default Calculator;