async function runCases({wasm,program,cases}){
  const logs=[]
  const write=s=>{if(logs.length<12)logs.push(String(s).slice(0,160))}
  const results=[]
  try{
    const py=await loadMicroPython({wasmBinary:wasm,stdout:write,stderr:write,pystack:8192})
    py.runPython(program+'\n')
    for (const [arg,expected] of cases){
      const call='solve('+JSON.stringify(arg)+')'
      py.runPython('_student_result = '+call+'\n_student_repr = repr(_student_result)\n_student_pass = (_student_result == '+JSON.stringify(expected)+')')
      results.push({actual:py.globals.get('_student_repr').slice(0,350),pass:py.globals.get('_student_pass')===true})
    }
    return {results,logs}
  }catch(e){return {results,logs,error:String(e).slice(0,800)}}
}
self.onmessage=async e=>self.postMessage(await runCases(e.data))
