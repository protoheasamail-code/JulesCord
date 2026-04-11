const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports on the current build progress of JulesCord by reading AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply('Cannot find my memory core (AGENTS.md). Something is very wrong.');
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Extract the "What Needs To Be Built" section
            const match = agentsContent.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)(\n##|$)/);
            let checklist = match ? match[1].trim() : "Hmm, I couldn't find my checklist in AGENTS.md.";

            if (checklist.length > 1900) {
                checklist = checklist.substring(0, 1900) + '... (truncated)';
            }

            const responseText = "**JulesCord Current Status & Checklist:**\n\n" + checklist + "\n\n*(Autonomously parsed from my memory state)*";

            await interaction.editReply(responseText);
        } catch (error) {
            console.error('Error in /status command:', (error && error.stack) ? error.stack : String(error));
            await interaction.editReply('An error occurred while reading my internal state. Don\'t worry, I\'ll fix it next loop.');
        }
    },
};