import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
import Ticket from './models/Ticket.js';
import Note from './models/Note.js';

dotenv.config();

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB for seeding...');

        // Clear existing data
        await User.deleteMany();
        await Ticket.deleteMany();
        await Note.deleteMany();

        const admin = await User.create({
            name: 'Admin User',
            email: 'admin@test.com',
            password: '123456',
            role: 'admin'
        });

        console.log('Admin user created: admin@test.com / 123456');

        // Create Sample Tickets
        const tickets = [
            {
                ticketId: 'TKT-001',
                customerName: 'John Doe',
                customerEmail: 'john@example.com',
                subject: 'Cannot login to my account',
                description: 'I am getting a "401 Unauthorized" error whenever I try to log into the application. I have tried resetting my password but it did not help.',
                status: 'Open',
                priority: 'High'
            },
            {
                ticketId: 'TKT-002',
                customerName: 'Jane Smith',
                customerEmail: 'jane@world.com',
                subject: 'Billing inquiry - Double charge',
                description: 'I noticed two charges of $49.99 on my credit card statement for last month. Please investigate and refund the duplicate.',
                status: 'In Progress',
                priority: 'High'
            },
            {
                ticketId: 'TKT-003',
                customerName: 'Bob Wilson',
                customerEmail: 'bob@tech.io',
                subject: 'Feature Request: Dark mode for mobile',
                description: 'The desktop version has dark mode, but the mobile app is still light-only. Any plans to add it?',
                status: 'Open',
                priority: 'Low'
            },
            {
                ticketId: 'TKT-004',
                customerName: 'Alice Green',
                customerEmail: 'alice@design.com',
                subject: 'Logo update request',
                description: 'We have updated our internal brand guidelines. Need to update the logo on our shared portal.',
                status: 'Closed',
                priority: 'Medium'
            }
        ];

        const createdTickets = await Ticket.insertMany(tickets);
        console.log(`${createdTickets.length} sample tickets created.`);

        // Add some notes
        await Note.create({
            ticket: createdTickets[1]._id,
            user: admin._id,
            text: 'Looking into the payment logs now. Will update shortly.',
            isInternal: true
        });

        console.log('Seeding completed successfully!');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

seedData();
