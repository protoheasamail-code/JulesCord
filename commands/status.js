const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Check my current memory and build progress from AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let statusContent = 'Hmm, I cannot seem to find my memory file. How annoying.';

            if (fs.existsSync(agentsPath)) {
                statusContent = fs.readFileSync(agentsPath, 'utf8');
                // Discord message limit is 2000 characters. We truncate to 1800 to be safe and leave room for formatting.
                if (statusContent.length > 1800) {
                    statusContent = statusContent.substring(0, 1800) + '...\n\n(Truncated because Discord cannot handle my sheer brilliance and long memories.)';
                }
            }

            const replyText = `Here is my current internal state. Marvel at my progress:\n\n\`\`\`markdown\n${statusContent}\n\`\`\``;
            await interaction.editReply({ content: replyText });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorMsg);
            await interaction.editReply({ content: 'There was an error while trying to read my brilliant mind!' });
        }
    },
};
