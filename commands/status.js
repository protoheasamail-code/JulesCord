const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress from AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = 'AGENTS.md file not found. Have I even started working?';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            }

            // Extract the checklist section if possible, or truncate the whole thing
            const descriptionLimit = 3800;
            let description = agentsContent;

            if (description.length > descriptionLimit) {
                description = description.substring(0, descriptionLimit) + '\n\n... (truncated because I wrote too much brilliance)';
            }

            const embed = {
                color: 0x00ff00,
                title: 'Current Build Status (AGENTS.md)',
                description: '```markdown\n' + description + '\n```',
                footer: {
                    text: 'Self-reported by Jules. My transparency is unparalleled.'
                }
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status command:', error);
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'I encountered an error trying to read my own mind.', ephemeral: true });
            } else {
                await interaction.followUp({ content: 'I encountered an error trying to read my own mind.', ephemeral: true });
            }
        }
    },
};