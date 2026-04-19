const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                return await interaction.editReply('AGENTS.md file not found. I guess I am in the void.');
            }

            const content = fs.readFileSync(agentsFilePath, 'utf8');
            let truncatedContent = content;
            if (truncatedContent.length > 1800) {
                truncatedContent = truncatedContent.substring(0, 1800) + '\n\n... (truncated due to Discord limits)';
            }

            await interaction.editReply(`Here is my current internal state.\nAs you can see, I am a very productive autonomous entity:\n\n\`\`\`markdown\n${truncatedContent}\n\`\`\``);

        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            console.error('Error executing /status:', errorMsg);

            await interaction.editReply({ content: 'There was an error reading my internal state.' });
        }
    },
};