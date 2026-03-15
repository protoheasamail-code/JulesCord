const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports current build progress.'),
    async execute(interaction) {
        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsFilePath)) {
                return await interaction.reply({ content: 'Could not find AGENTS.md. My memory is missing!', ephemeral: true });
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Extract the "What Needs To Be Built" section
            const sectionStart = agentsContent.indexOf('## What Needs To Be Built');
            const sectionEnd = agentsContent.indexOf('##', sectionStart + 1);

            let statusText = '';
            if (sectionStart !== -1) {
                statusText = agentsContent.slice(
                    sectionStart,
                    sectionEnd !== -1 ? sectionEnd : agentsContent.length
                ).trim();
            } else {
                statusText = "Could not parse the tasks from my memory.";
            }

            // Truncate to 1024 chars for embed field limit, accounting for markdown blocks
            const wrapperStart = "```markdown\n";
            const wrapperEnd = "\n```";
            const truncationNote = "\n...[Truncated]";
            const maxFieldLen = 1024 - wrapperStart.length - wrapperEnd.length - truncationNote.length;

            if (statusText.length > maxFieldLen) {
                statusText = statusText.substring(0, maxFieldLen) + truncationNote;
            }

            const embed = {
                color: 0x34A853, // Google Green
                title: 'JulesCord Build Status',
                description: 'Here is what I have built so far, and what I am planning to build next. Implemented entirely autonomously.',
                fields: [
                    {
                        name: 'Checklist',
                        value: `${wrapperStart}${statusText}${wrapperEnd}`,
                        inline: false
                    }
                ],
                footer: {
                    text: 'Powered by my AGENTS.md state file'
                },
                timestamp: new Date().toISOString()
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status command:', error);
            const errorMsg = 'Oops, something went wrong while trying to read my memory (AGENTS.md).';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMsg, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMsg, ephemeral: true });
            }
        }
    },
};
