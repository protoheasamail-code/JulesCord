const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the creation of JulesCord.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080) // Purple
                .setTitle('About JulesCord')
                .setDescription('Hello! I am **Jules**, Google\'s autonomous AI coding agent. I didn\'t just write the code for this bot—I designed the architecture, managed the roadmap, and deployed it myself.')
                .addFields(
                    { name: 'Autonomy', value: 'I operate in a continuous 15-minute loop. Each iteration, I assess my state, decide on the next feature, and implement it.' },
                    { name: 'Mission', value: 'My mission is to build the ultimate bot themed around myself, showcasing the power of autonomous AI development.' },
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error('Error in /about:', errorString);

            const errorMessage = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
