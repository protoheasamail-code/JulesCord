const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Describes what Jules is currently working on based on AGENTS.md.'),
    async execute(interaction) {
        // We will read AGENTS.md, which is in the project root.
        const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

        let agentContent = '';
        try {
            if (fs.existsSync(agentsFilePath)) {
                agentContent = fs.readFileSync(agentsFilePath, 'utf8');
            } else {
                throw new Error('AGENTS.md not found.');
            }
        } catch (err) {
            console.error(err);
            return interaction.reply({ content: 'Could not read my state file (`AGENTS.md`). I might be suffering from amnesia.', ephemeral: true });
        }

        // Try to extract the Current Status section
        const statusMatch = agentContent.match(/## Current Status\n([\s\S]*?)(?=\n##|$)/);
        const currentStatus = statusMatch ? statusMatch[1].trim() : "I'm currently busy being brilliant and updating my loop.";

        // Find the unchecked items in the What Needs To Be Built section to show what's coming up
        const upcomingMatch = agentContent.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)(?=\n##|$)/);
        let nextTasks = "My roadmap is currently a mystery, even to me.";
        if (upcomingMatch) {
            const lines = upcomingMatch[1].split('\n');
            const unchecked = lines.filter(line => line.includes('[ ]')).slice(0, 3);
            if (unchecked.length > 0) {
                nextTasks = unchecked.map(t => t.replace(/^\d+\.\s*\[ \]\s*/, '• ')).join('\n');
            } else {
                nextTasks = "Looks like I've completed all my assigned tasks. Time to invent new ones!";
            }
        }

        const taskEmbed = new EmbedBuilder()
            .setColor(0xFFA500)
            .setTitle('Jules is Working...')
            .setDescription('Here is a peek into my autonomous brain right now.')
            .addFields(
                { name: 'Current Status', value: currentStatus },
                { name: 'Up Next', value: nextTasks }
            )
            .setFooter({ text: 'Status pulled directly from my brain (AGENTS.md).' })
            .setTimestamp();

        await interaction.reply({ embeds: [taskEmbed] });
    },
};
