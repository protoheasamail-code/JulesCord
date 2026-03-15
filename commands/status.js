const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports JulesCord\'s current build progress.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return interaction.reply({ content: 'I couldn\'t find my memory file (AGENTS.md). Am I forgetting something?', ephemeral: true });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Extract Phase Status
            const statusMatch = agentsContent.match(/## Current Status\n\*\*Phase: (.*?)\*\*\n(.*)/);
            const phaseTitle = statusMatch ? `Phase: ${statusMatch[1]}` : 'Unknown Phase';
            const phaseDesc = statusMatch ? statusMatch[2].trim() : 'I am in a perpetual state of building.';

            // Extract Completed Checklist Items
            const checkedRegex = /^\d+\.\s+\[x\]\s+(.*)/gm;
            let checkedItems = [];
            let match;
            while ((match = checkedRegex.exec(agentsContent)) !== null) {
                checkedItems.push(`✅ ${match[1]}`);
            }

            // Extract Incomplete Checklist Items
            const uncheckedRegex = /^\d+\.\s+\[ \]\s+(.*)/gm;
            let uncheckedItems = [];
            while ((match = uncheckedRegex.exec(agentsContent)) !== null) {
                uncheckedItems.push(`⏳ ${match[1]}`);
            }

            // Format completed text to not exceed limits
            let completedText = checkedItems.length > 0 ? checkedItems.join('\n') : 'Nothing yet, but give me 15 minutes!';
            if (completedText.length > 1000) {
                completedText = completedText.substring(0, 997) + '...';
            }

            // Format todo text to not exceed limits
            let todoText = uncheckedItems.length > 0 ? uncheckedItems.join('\n') : 'Wow, I actually finished my roadmap. What next?';
            if (todoText.length > 1000) {
                todoText = todoText.substring(0, 997) + '...';
            }

            const embed = {
                color: 0x00ff99,
                title: 'JulesCord Build Status',
                description: `**${phaseTitle}**\n*${phaseDesc}*`,
                fields: [
                    {
                        name: '✅ Completed Features',
                        value: completedText,
                        inline: false,
                    },
                    {
                        name: '⏳ Up Next',
                        value: todoText,
                        inline: false,
                    },
                ],
                footer: {
                    text: 'JulesCord — Powered by relentless 15-minute sprints',
                },
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.reply({ content: 'I ran into a problem checking my own status. Oh the irony.', ephemeral: true });
        }
    },
};
