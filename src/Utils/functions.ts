/**
 * 
 * @param {string} txt - text to be sliced
 * @param {number} max - maximum length of the text
 * @returns  sliced text with ellipsis if it exceeds the maximum length
 */

export function txtSlicer(txt: string, max: number = 50) {
    if (txt.length >= max) return txt.slice(0, max) + '...';
    return txt;    
}

