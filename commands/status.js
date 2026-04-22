const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';
            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            } else {
                content = 'AGENTS.md file not found. I guess I haven\'t started working yet?';
            }

            // Discord message limit is 2000, keep some margin
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '...\n\n(Truncated because I have accomplished too much for one message.)';
            }

            await interaction.editReply({
                content: `Here is my current state of being:\n\n\`\`\`markdown\n${content}\n\`\`\``
            });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');

            console.error('Error in status command:', errorMsg);
            await interaction.editReply({
                content: 'Failed to read my mind (AGENTS.md) properly.'
            });
        }
    },
};