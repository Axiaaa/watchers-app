import { Button } from "./ui/button";
import { Menu, Image} from "@chakra-ui/react"
import { LuCalendar, LuDownload } from "react-icons/lu";

const googleCalendarPath = "Google_Calendar_icon.png";

export default function CalendarMenu({title}) {
    return (
        <Menu.Root>
          <Menu.Trigger asChild>
            <Button>
              <LuCalendar/>{title}
            </Button>
          </Menu.Trigger>
          <Menu.Positioner>
            <Menu.Content>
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
