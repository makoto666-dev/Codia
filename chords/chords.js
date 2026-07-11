const chordData = {
    "C": {
        fret: 1,
        strings: ["x", 3, 2, 0, 1, 0],
    },
    "Cm": {
        fret: 1,
        strings: ["x", 3, 5, 5, 4, 3],
    },
    "D": {
        fret: 1,
        strings: ["x", "x", 0, 2, 3, 2],
    },
    "Dm": {
        fret: 1,
        strings: ["x", "x", 0, 2, 3, 1],
    },
    "E": {
        fret: 1,
        strings: [0, 2, 2, 1, 0, 0],
    },
    "Em": {
        fret: 1,
        strings: [0, 2, 2, 0, 0, 0],
    },
    "F": {
        fret: 1,
        strings: [1, 3, 3, 2, 1, 1],
    },
    "Fm": {
        fret: 1,
        strings: [1, 3, 3, 1, 1, 1],
    },
    "G": {
        fret: 1,
        strings: [3, 2, 0, 0, 0, 3],
    },
    "Gm": {
        fret: 1,
        strings: [3, 5, 5, 3, 3, 3],
    },
    "A": {
        fret: 1,
        strings: ["x", 0, 2, 2, 2, 0],
    },
    "Am": {
        fret: 1,
        strings: ["x", 0, 2, 2, 1, 0],
    },
    "B": {
        fret: 1,
        strings: ["x", 2, 4, 4, 4, 2],
    },
    "Bm": {
        fret: 1,
        strings: ["x", 2, 4, 4, 3, 2],
    },
};

function createChordSVG(chordName) {
    const chord = chordData[chordName];
    if (!chord) {
        return ""; // コードが見つからない場合は空のSVGを返す
    }

    const width = 180;
    const height = 220;
    
    let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`;

    // 弦を描く
    for (let i = 0; i < 6; i++) {
        const x = 30 + i * 24;
        svg += `<line x1="${x}" y1="50" x2="${x}" y2="170" stroke="black" stroke-width="2"/>`;
    }

    // フレットを描く
    for (let i = 0; i < 5; i++) {
        const y = 50 + i * 30;
        svg += `<line x1="30" y1="${y}" x2="150" y2="${y}" stroke="black" stroke-width="${i==0 && chord.fret==1 ? 4 : 2}"/>`;
    }

    // 押さえる位置を描く
    chord.strings.forEach((fret, i) => {

        const x = 30 + i * 24;

        if (fret === "x") {

            svg += `<text x="${x}" y="40" text-anchor="middle" font-size="18">x</text>`;

        } else if (fret === 0) {
        
            svg += `<text x="${x}" y="40" text-anchor="middle" font-size="18">○</text>`;
    
        } else {

            const y = 50 + (fret - 0.5) * 30;

            svg += `<circle cx="${x}" cy="${y}" r="8" fill="black" />`;

        }
    });

    svg += `</svg>`;

    return svg;
}

