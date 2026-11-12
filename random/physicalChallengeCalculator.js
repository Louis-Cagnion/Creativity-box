/**
 * convert time string into seconds number
 * @param {sting} time
 * @returns {number}
 */
function convertToSeconds(time)
{
    const match = time.match(/(\d+)([a-z]+)/i)
    if (!match) {
        console.error('Invalid time format, unable to parse it')
        return -1
    }
    const nb = parseInt(match[1], 10)
    if (isNaN(nb)) {
        console.error('time is Not a number')
        return -1
    }
    const unit = match[2]
    const units = {sec: 1, min: 60, heu: 3600, jou: 86400, sem: 604800, moi: 18144000, ann: 217728000}
    const keys = Object.keys(units)
    if (!keys.includes(unit)) {
        console.error(`time unit ${unit} is invalid`)
        return -1
    }
    return nb * units[unit]
}

/**
 * Divide the challenge in cuts through time and displays it
 * Displays nothing if an eror is found
 * @param {Object.<string, !number>} challenges dictionnary {exercice: reps}, reps can't be negative or null
 * @param {string} time '(nb)(timeunit 3 first char fr)' ex : 1heu, 65min, 36sec
 * @param {string} cutSpan same format as time argument
 */
function sectionCut(challenges = {}, time = '', cutSpan = "1min") {
    if (!time || !challenges) {
        console.error('time or challenges variable is empty')
        return
    }
    Object.entries(challenges).forEach(([key, value]) => {
        if (value < 0) {
            console.error(`${key} has negative reps : ${value}`)
        }
    })
    const originalTime = time
    const originalcutSpan = cutSpan
    time = convertToSeconds(time);
    cutSpan = convertToSeconds(cutSpan);
    if (time === -1 || cutSpan === -1)
        return
    if (time < cutSpan) {
        console.error(`cutSpan (${cutSpan}) is greater than time (${time})`)
        return
    }
    const cutNb = time / cutSpan
    console.log(`To complete this challenge in ${originalTime}, you should do every ${originalcutSpan}:`)
    Object.entries(challenges).forEach(([key, value]) => {
        reps = value / cutNb
        if (!Number.isInteger(reps))
            reps = reps.toFixed(1)
        console.log(`- ${reps} ${key}`);
    })
}

sectionCut({
    /* "push-ups": 4000, */
    "pull-ups": 1000/* ,
    squats: 5000,
    burpees: 3000,
    dips: 1500,
    "shin-ups": 2000 */
}, '6heu', '1min')