const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content;
            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            } else {
                content = "Could not find AGENTS.md. Maybe Jules hasn't created it yet?";
            }

            // Truncate to avoid 2000 character limit
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '...\n\n[Content truncated for length]';
            }

            await interaction.editReply({
                content: `Here is the current state of my magnificent existence from AGENTS.md:\n\`\`\`md\n${content}\n\`\`\``
            });
        } catch (error) {
            console.error('Error executing /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I tried to fetch my status, but the file system is beneath me right now.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I tried to fetch my status, but the file system is beneath me right now.', ephemeral: true });
            }
        }
    },
};
