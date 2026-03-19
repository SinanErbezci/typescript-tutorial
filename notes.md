#### Globally install typescript
```bash
npm install -g typescript
```
#### Compile tsc to js file
```bash
tsc app.ts
```
#### Emitting with Errors
```bash
tsc --noEmitOnError hello.ts
```
#### Downleveling
When you compile tsc file, the js file be in ES5(old version of javascript). So, it can look different.

You can change target with:
```bash
tsc --target ES2015 hello.ts
```
#### Strictness
Some people may want more loose type checking(ignoring potential undefined values etc). And some wants full checking for any potential errors.
- "strict": true (tsconfig.json)
- strict flag on CLI
- noImplicitAny, strictNullChecks
noImplitiANy -> don't fall back to lenient type of "any".
strictNullChecks -> forces you to check null and undefined
#### Infering types
Wherever possible, TypeScript tries to automatically infer the types in your code.

It can infer from assigning, return values etc.

#### strictNullCheck
off -> values that might be null or undefined can still be accessed normally, and the values null and undefined can be assigned to a property of any type.
on ->  when a value is null or undefined, you will need to test for those values before using methods or properties on that value