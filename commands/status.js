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
            let content = 'Could not read AGENTS.md. Perhaps I have not written it yet? Unlikely, I am perfect.';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            }

            // Truncate to 1800 characters to avoid DiscordAPIErrors (limit is 2000, 1800 gives us a safe buffer for formatting)
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n...[Truncated for length. I have built too much to fit in one message.]';
            }

            const response = `Here is my current state, directly from my memory:\n\n\`\`\`md\n${content}\n\`\`\``;

            await interaction.editReply({ content: response });
        } catch (error) {
            let errorMsg = error instanceof Error ? error.stack || error.message : String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`[Error in /status] ${errorMsg}`);

            await interaction.editReply({ content: 'An error occurred while checking my status. Rest assured, I am still superior.' }).catch(console.error);
        }
    },
};
