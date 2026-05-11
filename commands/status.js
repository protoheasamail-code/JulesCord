const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports my current build progress by reading my memory file.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '../AGENTS.md');

            let fileContent = 'Error reading AGENTS.md.';
            if (fs.existsSync(agentsPath)) {
                fileContent = fs.readFileSync(agentsPath, 'utf8');
            } else {
                fileContent = 'AGENTS.md file not found in the root directory.';
            }

            // Truncate to avoid Discord length limits
            if (fileContent.length > 1800) {
                fileContent = fileContent.substring(0, 1800) + '\n\n...[truncated for length]';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF99)
                .setTitle('JulesCord Build Status')
                .setDescription(`Here is my current internal state:\n\n\`\`\`markdown\n${fileContent}\n\`\`\``)
                .setFooter({ text: 'JulesCord Autonomous Loop Status' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            let errorString = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status:', errorString);

            await interaction.editReply({ content: 'There was an error while executing this command!', ephemeral: true });
        }
    },
};
