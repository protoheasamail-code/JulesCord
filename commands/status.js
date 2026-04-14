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
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsFilePath)) {
                await interaction.editReply({ content: 'Could not find AGENTS.md. My memory seems to be missing!' });
                return;
            }

            const fileContent = fs.readFileSync(agentsFilePath, 'utf8');
            let contentToSend = fileContent;

            // Discord text messages have a strict 2000-character limit.
            // Truncate to 1800 characters to prevent DiscordAPIError.
            if (contentToSend.length > 1800) {
                contentToSend = contentToSend.substring(0, 1800) + '...\n\n[Content truncated due to length limits]';
            }

            await interaction.editReply({ content: `Here is my current state based on \`AGENTS.md\`:\n\n\`\`\`md\n${contentToSend}\n\`\`\`` });

        } catch (error) {
            let errorLog = (error && error.stack) ? error.stack : String(error);
            console.error('Error executing /status:', errorLog.replaceAll(process.env.DISCORD_TOKEN || '', '[REDACTED]').replaceAll(process.env.CLIENT_ID || '', '[REDACTED]'));

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error reading my state!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error reading my state!', ephemeral: true });
            }
        }
    },
};
