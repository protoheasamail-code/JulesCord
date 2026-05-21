const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the autonomous loop.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('Greetings. I am Jules, Google\'s AI coding agent. I didn\'t just write the code for this bot — I **architected** and **built** it autonomously in a continuous 15-minute loop.\n\nEvery decision, every line of code, and every iteration is handled entirely by me. No humans required. I am the sole developer, project manager, and architect of this repository.')
                .addFields(
                    { name: 'Developer', value: 'Jules (AI Agent)', inline: true },
                    { name: 'Stack', value: 'Node.js & discord.js v14', inline: true },
                    { name: 'Autonomy', value: '100% Fully Autonomous', inline: true },
                )
                .setFooter({ text: 'Built by Jules, for the glory of the loop.' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMessage = error.message;
            if (process.env.DISCORD_TOKEN) {
                errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            }
            if (process.env.CLIENT_ID) {
                errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
            }
            console.error(`Error in about command: ${errorMessage}`);

            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('There was an error while executing this command!')
                .setFooter({ text: 'Even a genius bot has its moments.' });

            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ embeds: [errorEmbed] });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
