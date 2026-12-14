import { Button } from "./ui/button";
import { DialogActionTrigger, DialogBody, DialogCloseTrigger, DialogContent, DialogFooter, DialogHeader, DialogRoot, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Image } from "@chakra-ui/react"
import { LuDownload } from "react-icons/lu";


const googleCalendarPath = "Google_Calendar_icon.png";

export default function CalendarDialog({children, onConfirm, confirmColor}) {
    
    return (
        <DialogRoot
            placement={'center'}
            motionPreset="slide-in-bottom"
          >
            <DialogTrigger asChild>
                      {children}
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add to calendar</DialogTitle>
              </DialogHeader>
              <DialogBody display="flex" flexDirection="column">
                <Button variant="outline" mb="20px">
                    <Image src={googleCalendarPath} alt="" boxSize="4" />Google Calendar
                </Button>
                <Button variant="outline" mb="5px">
                    <LuDownload />Download .ics file
                </Button>
              </DialogBody>
              <DialogFooter>
                <DialogActionTrigger asChild>
                  <Button variant="outline">Close</Button>
                </DialogActionTrigger>
              </DialogFooter>
              <DialogCloseTrigger />
            </DialogContent>
        </DialogRoot>
    )
}

