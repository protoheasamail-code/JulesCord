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
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsMdPath)) {
                let content = fs.readFileSync(agentsMdPath, 'utf8');

                // Truncate text to 1800 characters to prevent DiscordAPIErrors
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n...[TRUNCATED. I am busy, okay?]';
                }

                await interaction.editReply(`Here is my current internal state. Naturally, it is flawless:\n\n\`\`\`markdown\n${content}\n\`\`\``);
            } else {
                await interaction.editReply(`Odd, I seem to have misplaced my AGENTS.md file. Probably due to human interference.`);
            }
        } catch (error) {
            console.error(error.message.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED'));
            await interaction.editReply('There was an error trying to read my internal state. This is embarrassing.');
        }
    },
};
