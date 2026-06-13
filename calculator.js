// Calculator logic for the Simple Calculator
// Supports: +, -, *, /, \\ (integer division), ^ (power), % (percent), C (clear), backspace

const expressionEl = document.getElementById('expression')
const resultEl = document.getElementById('result')

let expr = ''

function updateDisplay(){
	expressionEl.textContent = expr
	try{
		const val = evaluateExpression(expr)
		resultEl.textContent = val === '' ? '0' : String(val)
	}catch(e){
		resultEl.textContent = ''
	}
}

function press(key){
	if(key === 'clear'){
		expr = ''
		updateDisplay()
		return
	}
	if(key === 'back'){
		expr = expr.slice(0,-1)
		updateDisplay()
		return
	}
	if(key === 'percent'){
		// treat as divide by 100 of the last number
		expr = expr + '%'
		updateDisplay()
		return
	}
	if(key === 'power'){
		expr += '^'
		updateDisplay()
		return
	}
	if(key === '='){
		try{
			const val = evaluateExpression(expr)
			expr = String(val)
			updateDisplay()
		}catch(e){
			resultEl.textContent = 'Error'
		}
		return
	}

	// regular input (digits, operators, dot)
	expr += key
	updateDisplay()
}

// Map UI button clicks
document.querySelectorAll('.key').forEach(btn=>{
	btn.addEventListener('click',()=>{
		const action = btn.dataset.action
		press(action)
	})
})

// Keyboard support
window.addEventListener('keydown', (e)=>{
	const key = e.key
	if((/^[0-9]$/).test(key) || ['+','-','*','/','.','%'].includes(key)){
		press(key)
		e.preventDefault()
		return
	}
	if(key === '\\' || key === '^'){
		press(key)
		e.preventDefault()
		return
	}
	if(key === 'Enter'){
		press('=')
		e.preventDefault()
		return
	}
	if(key === 'Backspace'){
		press('back')
		e.preventDefault()
		return
	}
	if(key.toLowerCase() === 'c'){
		press('clear')
		e.preventDefault()
		return
	}
})

// Evaluate expression safely: replace custom operators and compute
function evaluateExpression(input){
	if(!input) return ''

	// Replace unicode division/multiplication signs if present
	let s = input.replace(/÷/g,'/').replace(/×/g,'*').replace(/−/g,'-')

	// Handle percent: convert number% to (number/100)
	// We'll replace occurrences like 50% -> (50/100)
	s = s.replace(/(\d+(?:\.\d+)?)%/g, '($1/100)')

	// Handle backslash as integer division: a\b -> Math.trunc(a/b)
	// Replace a\b with (Math.trunc(a/b)) using a small parser for tokens
	s = s.replace(/(\d+(?:\.\d+)?)(?:\\)(\d+(?:\.\d+)?)/g, '(Math.trunc($1/$2))')

	// Handle power ^ as Math.pow
	s = s.replace(/(\d+(?:\.\d+)?|\([^)]*\))\^(\d+(?:\.\d+)?|\([^)]*\))/g, 'Math.pow($1,$2)')

	// Prevent any characters other than numbers, operators, parentheses, Math, trunc, pow, decimal
	if(/[^0-9+\-*/(),.\% Mathtruncpow]/.test(s)){
		throw new Error('Invalid characters')
	}

	// eslint-disable-next-line no-eval
	const val = eval(s)
	if(typeof val === 'number' && !Number.isFinite(val)) throw new Error('Math error')
	return val
}

// initialize
updateDisplay()

