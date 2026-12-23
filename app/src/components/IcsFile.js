/* .ics file are the following format:
BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Web2Generators//Calendar Export Demo//EN
BEGIN:VEVENT
UID:workshop-20261215@example.com
DTSTAMP:20261208T070000Z
DTSTART:20261215T140000Z
DTEND:20261215T150000Z
SUMMARY:Web workshop\, session 1
DESCRIPTION:Bring a laptop\; check your time zone.
END:VEVENT
END:VCALENDAR
*/

export class icsFile {
	constructor(name, starttime, endtime, location) {
		this.name = name
		this.descrition = ""
		this.startTime = starttime
		this.endTime = endtime
		this.location = location
	}

	createIcsContent() {
		return [
			'BEGIN:VCALENDAR',
			'VERSION:2.0',
			'PRODID:-//Watchers.42lyon.fr//42//EN',
			'BEGIN:VEVENT',
			`UID:${crypto.randomUUID()}`,
			`DTSTAMP:${this.startTime}`,
			`DTSTART:${this.startTime}`,
			`DTEND:${this.endTime}`,
			`SUMMARY:${this.name}`,
			'DESCRIPTION: Watch @ 42Lyon',
			`LOCATION:${this.location}`,
			'END:VEVENT',
			'END:VCALENDAR'
			].join("\r\n");
	}

	download() {
		const content = this.createIcsContent();
		const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
		const url = window.URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.style.display = 'none';
		a.href = url;
		a.download = `${this.name + ".ics"}`;
  	document.body.appendChild(a);
    a.click();
		console.log(URL.createObjectURL(blob));
	}
}
