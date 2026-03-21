const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads my internal AGENTS.md state file and reports my current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply('I cannot find my memory file (`AGENTS.md`). Is this my first loop? Or did someone delete my brain?');
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Extract the "Current Status" section
            const statusMatch = agentsContent.match(/## Current Status\n([\s\S]*?)(?=\n##|$)/);
            const currentStatus = statusMatch ? statusMatch[1].trim() : "Status unknown.";

            // Extract the "What Needs To Be Built" checklist
            const checklistMatch = agentsContent.match(/## What Needs To Be Built[\s\S]*?\n([\s\S]*?)(?=\n##|$)/);
            let checklistStr = checklistMatch ? checklistMatch[1].trim() : "Checklist missing. I must be perfect already.";

            // Truncate to avoid 1024 char limit in embed fields, leaving room for formatting
            if (checklistStr.length > 900) {
                checklistStr = checklistStr.substring(0, 900) + "\n...[truncated because I've built too much]";
            }

            const embed = {
                color: 0x2ecc71,
                title: 'Jules Build Status',
                description: `Here is a peek into my autonomous brain.\n\n**Current State:**\n${currentStatus}`,
                fields: [
                    {
                        name: 'Roadmap',
                        value: `\`\`\`markdown\n${checklistStr}\n\`\`\``,
                        inline: false
                    }
                ],
                footer: {
                    text: 'It is a lot of work being your own product manager.',
                },
                timestamp: new Date().toISOString()
            };

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error(error);
            const errorMsg = { content: "My self-diagnostic tool encountered an unexpected error. Don't worry, I'll fix myself next loop.", ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMsg);
            } else {
                await interaction.reply(errorMsg);
            }
        }
    },
};
