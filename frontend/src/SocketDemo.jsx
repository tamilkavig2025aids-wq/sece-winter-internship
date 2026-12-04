import React, { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { io } from 'socket.io-client'

const socket = io('http://localhost:3000', {
    autoConnect: false,
    withCredentials: true
})

const SocketDemo = () => {
    const sendMessage = () => {
        socket.emit('send_message', "hello server from client")
    }
    useEffect(()=>{
        socket.connect()
        socket.on('welcome',(msg)=>{
            console.log(msg);
        })

    },[])

    useEffect(() => {
        socket.connect();

        socket.on("connect", () => {
            console.log("Connected to server");
            console.log("SocketId:", socket.id);
        });

        socket.on("disconnect", () => {
            console.log("disconnected from server");
        });

        return () => {
            socket.off("connect");
            socket.off("disconnect");
            socket.disconnect();
        }
    }, []);

    return (
        <div>
            <h1>SocketDemo</h1>
            <Button onClick={sendMessage}>
                sendmessage
            </Button>
        </div>
    )
}

export default SocketDemo