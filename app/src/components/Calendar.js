import { Button } from "./ui/button";
import { Menu, Image} from "@chakra-ui/react"
import { LuCalendar, LuDownload } from "react-icons/lu";

const googleCalendarPath = "Google_Calendar_icon.png";

//Google agenda URL
const space = "%20" 
const location = `42${space}Lyon${space}Auvergne-Rhône-Alpes,${space}78${space}Rte${space}de${space}Paris,${space}69260${space}Charbonnières-les-Bains,${space}France`
const detail = ""

export default function CalendarMenu({title, exam}) {
    const examTitle = exam.title
    const startTime = exam.start_at.toISOString().replace(/[:.\-]/gm, "")
    const endTime = exam.end_at.toISOString().replace(/[:.\-]/gm, "")
    const baseUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=${examTitle}&dates=${startTime}/${endTime}&ctz=Europe/Paris&location=${location}`
  
    return (
        <Menu.Root>
          <Menu.Trigger asChild>
            <Button>
              <LuCalendar/>{title}
            </Button>
          </Menu.Trigger>
          <Menu.Positioner>
            <Menu.Content>
              <a link={baseUrl}> {baseUrl}</a>
              <Menu.Item value="Google Calendar">
                <Image src={googleCalendarPath} alt="" boxSize="4" />Google Calendar
              </Menu.Item>
              <Menu.Item value="Download .ics file">
                <LuDownload />Download .ics file
              </Menu.Item>
            </Menu.Content>
          </Menu.Positioner>
      </Menu.Root>
  )
}
