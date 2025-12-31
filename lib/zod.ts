import {object, string, coerce, array} from "zod";

export const RoomSchema = object({
    name: string().min(1),
    description: string().min(50),
    capacity: coerce.number().gt(0),
    price: coerce.number().gt(0),
    amenities: array(string()).nonempty(),
})

export const ReserveSchema = object({
    name: string().min(1),
    phone: string().min(10),
});

export const ContactSchema = object ({
    name: string().min(6, "Name At Least 6 Char"),
    email: string().min(6, "Email At Least 6 Char").email("Please Enter a Valid Email"),
    subject: string().min(6, "Subject At Least 6 Char"),
    message: string().min(50, "Message At Least 6 Char").max(200, "Message Max 200 Char")
});