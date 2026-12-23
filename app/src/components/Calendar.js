import { Button } from "./ui/button";
import { Menu, Image} from "@chakra-ui/react"
import { LuCalendar, LuDownload } from "react-icons/lu";
import { icsFile } from "./IcsFile";

const googleCalendarPath = "Google_Calendar_icon.png";

//Google agenda URL
const space = "%20"
const location = "42 Lyon Auvergne-Rhône-Alpes, 78 Rte de Paris, 69260 Charbonnières-les-Bains, France"

export default function CalendarMenu({ title, exam }) {

	//Date is added to the default name so user can keep track of them if they end update download lots of .ics
	const examTitle = (exam.title == "" ? "Watch 42Lyon " + exam.start_at.toUTCString() : exam.title)

	// ICS file dont want the 000Z part of 2026-12-23T02:46:00.000Z for some reason so we first remove it before trimming dots and semicolons
	const startTime = exam.start_at.toISOString().replace(/\.\d{3}/, '').replace(/[:.\-]/gm, "")
	const endTime = exam.end_at.toISOString().replace(/\.\d{3}/, '').replace(/[:.\-]/gm, "")

  const googleCalendarUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=${examTitle}&dates=${startTime}/${endTime}&ctz=Europe/Paris&location=${location.replaceAll(' ', "%20")}`
  const ics = new icsFile(examTitle, startTime, endTime, location);

  return (
      <Menu.Root>
        <Menu.Trigger asChild>
          <Button>
            <LuCalendar/>{title}
          </Button>
        </Menu.Trigger>
        <Menu.Positioner>
          <Menu.Content>
            <Menu.Item value="google-calendar" asChild>
                <a //Opens in a new tab instead
                  href={googleCalendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image src={googleCalendarPath} alt="" boxSize="4" />
                  Google Calendar
                </a>
              </Menu.Item>
            <Menu.Item value="Download .ics file" onClick={() => ics.download()}>
              <LuDownload />Download .ics file
            </Menu.Item>
          </Menu.Content>
        </Menu.Positioner>
    </Menu.Root>
)
}
