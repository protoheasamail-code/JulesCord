const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Shows my current build progress by reading my internal state (AGENTS.md).'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const filePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(filePath)) {
                await interaction.editReply("I can't find my AGENTS.md file... Have I lost my memory?!");
                return;
            }

            const fileContent = fs.readFileSync(filePath, 'utf8');

            // Truncate the file content to fit within Discord's 2000 character limit for regular messages.
            // Leaving 200 chars for header/footer and padding.
            let truncatedContent = fileContent;
            if (fileContent.length > 1800) {
                truncatedContent = fileContent.substring(0, 1800) + "\n\n...(truncated due to Discord limits)";
            }

            await interaction.editReply(`Here is a peek into my brain (\`AGENTS.md\`):\n\n\`\`\`markdown\n${truncatedContent}\n\`\`\``);

        } catch (error) {
            console.error('Error executing /status command:', (error && error.stack) ? error.stack : String(error));
            const errorMsg = 'Oops, I failed to read my own mind. Try again later.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMsg, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMsg, ephemeral: true });
            }
        }
    },
};
