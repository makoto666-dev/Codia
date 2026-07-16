document.getElementById("export").addEventListener("click", exportAllChords);

async function exportAllChords(){
  
  const zip = new JSZip();

  const names = Object.keys(chordData);

  for(const name of names){
    await exportChord(name, zip);
  }

  const blob = await zip.generateAsync({
    type:"blob"
  })

  const a = document.createElement("a");

  a.href = URL.createObjectURL(blob);
  a.download = "chords.zip";
  a.click();

}

function exportChord(chordName, zip){

  return new Promise((resolve)=>{
    
    const svg = createChordSVG(chordName);

    const blob = new Blob([svg], {type:"image/svg+xml"});
  

    const url = URL.createObjectURL(blob);
    const img = new Image();

    img.onload = ()=>{
    
      const canvas = document.createElement("canvas");

      canvas.width = 180;
      canvas.height = 220;

      const ctx = canvas.getContext("2d");

      ctx.drawImage(img,0,0);

      URL.revokeObjectURL(url);
      const png = canvas.toDataURL("image/png");
      const base64 = png.split(",")[1];

      zip.file(
        chordName + ".png",
        base64,
        {base64:true}
      );

      resolve();
    
    };

    img.src = url;
  
  });

}