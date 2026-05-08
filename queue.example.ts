class Message {
    header: string;
    body: string;

    constructor(header: string, body: string) {
        this.header = header;
        this.body = body;
    }
}

class MessageQueue {
    private queue: Message[] = [];
    private waitingResolvers: ((msg: Message) => void)[] = [];

    async enqueue(message: Message) {
        console.log(`Enqueued: ${message.header} - ${message.body}`);

        // If someone is waiting → immediately resolve
        if (this.waitingResolvers.length > 0) {
            const resolve = this.waitingResolvers.shift()!;
            resolve(message);
        } else {
            this.queue.push(message);
        }
    }

    async dequeue(): Promise<Message> {
        console.log("Waiting Resolvers:", this.waitingResolvers);
        // If queue has data → return immediately
        if (this.queue.length > 0) {
            const msg = this.queue.shift()!;
            console.log(`Dequeued: ${msg.header} - ${msg.body}`);
            return msg;
        }

        // Otherwise wait
        return new Promise<Message>((resolve) => {
            this.waitingResolvers.push(resolve);
        });
    }
}

function producer(queue: MessageQueue, header: string, body: string) {
    queue.enqueue(new Message(header, body));
}

function consumer(queue: MessageQueue) {
    setInterval(async () => {
        const msg = await queue.dequeue();
        console.log(`Consumed: ${msg.header} - ${msg.body}`);
    }, 1000);
}

const queue = new MessageQueue();
consumer(queue);

// producer(queue, "Hello", "World");
// producer(queue, "Foo", "Bar");
// producer(queue, "Baz", "Qux");
// ["A","B","C"].map((value) => producer(queue, `Header ${value}`, `Body ${value}`));
/*
queue.dequeue().then(()=> console.log("Calling dequeue before enqueue")); // This will wait until a message is enqueued
setTimeout(() => producer(queue, "Delayed", "Message"), 2000); // After 2 seconds, this will enqueue a message and resolve the waiting dequeue call
*/