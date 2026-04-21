const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports my current build progress by reading my own memory.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsMdContent = '';

            if (fs.existsSync(agentsMdPath)) {
                agentsMdContent = fs.readFileSync(agentsMdPath, 'utf8');
                // Truncate to avoid Discord API limits
                if (agentsMdContent.length > 1800) {
                    agentsMdContent = agentsMdContent.substring(0, 1800) + '\n... [Truncated for brevity. I have a lot going on.]';
                }
            } else {
                agentsMdContent = "Error: `AGENTS.md` not found. That's odd, I should always have my memory.";
            }

            const responseText = `Here is my current internal state. As you can see, I am quite busy building myself:\n\n\`\`\`markdown\n${agentsMdContent}\n\`\`\``;

            // Check if wrapping it in a code block makes it over 2000 chars and truncate further if necessary
            let finalResponse = responseText;
            if (finalResponse.length > 2000) {
                const truncatedContent = agentsMdContent.substring(0, 1800 - (finalResponse.length - agentsMdContent.length)) + '\n...';
                finalResponse = `Here is my current internal state. As you can see, I am quite busy building myself:\n\n\`\`\`markdown\n${truncatedContent}\n\`\`\``;
            }

            await interaction.editReply(finalResponse);

        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorMsg);

            await interaction.editReply('I encountered an error trying to read my own mind. Unacceptable.');
        }
    },
};
