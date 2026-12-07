const add =require('./calculator')

test("should add 2 numbers",()=>{
    const res=add(88,99)
    expect(res).toBe(187) //string or value we use toBe // to compare primitive type
    expect("String value").toBe("String value")
    expect({name:"Tamil"}).toEqual({name:"Tamil"}) // to compare objects and arrays

    expect(10).toBeGreaterThan(5);
    expect(true).toBeTruthy();
    expect(false).toBeFalsy();
    expect(null).toBeNull();
    expect([1,2,3]).toContain(2);
    
})