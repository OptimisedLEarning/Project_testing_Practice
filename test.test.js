//importing the functions from assinment.js file.
const {capitalizeFirstLetter,reverseString ,calci,ceasear,cyptshift,analyzeArray} = require('./assinment.js');



//  testing capitalize first letter of sting.


test('capitalizes the first letter of a string', () => {
  expect(capitalizeFirstLetter('capitalizes the first letter of a string')).toBe('Capitalizes the first letter of a string');
});




//testing revese string

test('reverse a string', () => {
  expect(reverseString('capitalizes the first letter of a string')).toBe('gnirts a fo rettel tsrif eht sezilatipac');
});



// testing basic calculator function

test('adds two numbers', () => {
  expect(calci(2, 3, '+')).toBe(5);
});

test('subtracts two numbers', () => {
  expect(calci(5, 3, '-')).toBe(2);
});

test('multiplies two numbers', () => {
  expect(calci(2, 3, '*')).toBe(6);
});

test('divides two numbers', () => {
  expect(calci(6, 3, '/')).toBe(2);
});

test('returns "Invalid operator" for an invalid operator', () => {
  expect(calci(2, 3, '%')).toBe('Invalid operator');
}); 



// testing cysear cipher function

test('ceasar cipher with shift of 3', () => {
  expect(ceasear('abcXYZ', 3)).toBe('defABC');
}
);

test('ceasar cipher with shift of 1', () => {
  expect(ceasear('hello', 1)).toBe('ifmmp');
});

test('ceasar cipher with shift of 2', () => {
  expect(ceasear('xyz', 2)).toBe('zab');
});

test('ceasar cipher with shift of 0', () => {
  expect(ceasear('abc',0)).toBe('abc');
});




/// testing cyptshift function
//test('cyptshift with shift of 3', () => {
//  expect(cyptshift('riowe', 3)).toBe('defABC');
//}
//);

test('cyptshift with shift of 1', () => {
  expect(cyptshift('hello', 1)).toBe('ifmmp');
});


test('cyptshift with shift of 2', () => {
  expect(cyptshift('xyz', 2)).toBe('zab');
});

test('cyptshift with shift of 0', () => {
  expect(cyptshift('abc',0)).toBe('abc');
});




//testing analyze function

test('analyzeArray [1,8,3,4,2,6]', () => {
  expect(analyzeArray([1,8,3,4,2,6])).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6
  });
});

test('analyze array [10,20,30]', () => {
  expect(analyzeArray([10,20,30])).toEqual({
    average: 20,
    min: 10,
    max: 30,
    length: 3
  });
}
);

test('analyze array [-5,0,5]', () => {
  expect(analyzeArray([-5,0,5])).toEqual({
    average: 0,
    min: -5,
    max: 5,
    length: 3
  });
}
);