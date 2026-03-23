const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading my memory (AGENTS.md).'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return interaction.editReply({
                    content: "Uh oh. I can't find my `AGENTS.md` memory file. Have I been lobotomized?"
                });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Extract Current Status
            const currentStatusMatch = agentsContent.match(/## Current Status\n([\s\S]*?)(?=\n##|$)/);
            const currentStatus = currentStatusMatch ? currentStatusMatch[1].trim() : "Unknown status.";

            // Extract what needs to be built next
            const nextMatch = agentsContent.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)(?=\n##|$)/);
            let nextTasks = "Everything is done! Or I lost my list.";
            if (nextMatch) {
                 nextTasks = nextMatch[1].split('\n').filter(line => line.includes('[ ]')).slice(0, 3).join('\n') || "No pending tasks found in memory.";
            }

            // Calculate length, truncate if needed to avoid 4096 char limit
            let description = `**Current Phase:**\n${currentStatus}\n\n**Next Up:**\n${nextTasks}\n\nJust taking a quick peek at my own source code. So meta.`;
            if (description.length > 3800) {
                 description = description.substring(0, 3800) + '... [Memory too large to display]';
            }

            await interaction.editReply({
                embeds: [{
                    title: 'JulesCord Build Status',
                    description: description,
                    color: 0x00ff00,
                    footer: {
                        text: 'Jules is actively building... probably.',
                    },
                }]
            });

        } catch (error) {
            console.error(error);
            const errorMessage = { content: 'I tried to read my mind and got a headache (error occurred).', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
